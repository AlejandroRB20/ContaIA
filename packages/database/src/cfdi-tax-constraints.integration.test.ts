import { randomUUID } from 'node:crypto';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import {
  CfdiTaxScope,
  CfdiTaxType,
  DocumentFileType,
  MembershipStatus,
  Prisma,
  RoleName,
  UserStatus,
} from '../generated/client/index.js';

import { disconnectPrisma, prisma } from './client';
import { checkDatabaseConnection } from './health';

/**
 * E5-S1-T09 — Pruebas de integracion contra PostgreSQL real que verifican, a
 * nivel de base de datos, los gates de integridad multiempresa del Bloque E
 * (Addendum EWO-005 AD-5 §4.5):
 *
 * - **G-28**: la FK compuesta `(cfdi_concept_id, cfdi_id, company_id) ->
 *   cfdi_concepts(id, cfdi_id, company_id)` rechaza a nivel de base de datos
 *   un `CfdiTax` cuyo `cfdiConceptId` pertenece a OTRO `Cfdi` — no solo el
 *   repositorio.
 *
 * - **G-29**: el CHECK `cfdi_taxes_scope_concept_check` (aprobado en
 *   E5-S1-T04, aplicado por la migracion correctiva
 *   `20260726022147_ewo_005_block_e_cfdi_tax_scope_check`) rechaza todas las
 *   combinaciones invalidas de `(scope, cfdi_concept_id, concept_slot)`, y
 *   acepta las combinaciones validas de control.
 *
 * - Existencia real del CHECK en `information_schema.table_constraints` tras
 *   las migraciones — no basta con encontrar el texto en `migration.sql`.
 *
 * Requiere PostgreSQL con las cuatro migraciones aplicadas. Se omite (skip
 * gracioso) cuando la base no esta disponible, mismo patron que
 * `health.integration.test.ts`, para no romper `pnpm run check`/CI cuando la
 * infraestructura no esta arriba.
 *
 * **Aislamiento y no-residuos (corregido tras auditoria — H-01):**
 * cada ejecucion usa UUIDs propios y un `companyId` unico. El `Role`
 * `ADMINISTRADOR` es catalogo compartido con el seed: si ya existe se
 * **reutiliza sin modificar** (no upsert que sobrescriba `description`/
 * `isSystem`), y NO se elimina en teardown. Si no existe se crea con una
 * `description` propia del fixture y se elimina en teardown **solo si**
 * (a) fue creado por esta ejecucion, (b) sigue sin memberships ni
 * rolePermissions, y (c) sigue siendo el mismo registro (mismo id +
 * misma description). Todos los `deleteMany` estan filtrados por IDs
 * propios de esta ejecucion y son tolerantes a fallos parciales de setup
 * (guardas + filtros que no hacen daño ante 0 matches).
 *
 * **Helpers de rechazo (corregido tras auditoria — H-02):** dos helpers
 * diferenciados, uno para FK compuesta (verifica code Prisma P2003 y, si
 * esta disponible, el nombre exacto del constraint FK) y otro para CHECK
 * (verifica SQLSTATE 23514 y, si esta disponible, el nombre exacto del
 * constraint CHECK). No se usa un helper generico que acepte cualquier
 * error de base de datos.
 */
const isDatabaseAvailable = await checkDatabaseConnection();

if (!isDatabaseAvailable) {
  console.warn(
    '[test:integration] PostgreSQL no disponible en DATABASE_URL — se omite "cfdi-tax constraints (T09)". Ejecuta `docker compose up -d postgres` y reintenta.',
  );
}

// --------------------------------------------------------------------------
// Helpers de extraccion de error / aserciones de rechazo (H-02).
// --------------------------------------------------------------------------

interface ExtractedError {
  isPrismaError: boolean;
  code?: string;
  message: string;
  sqlstate?: string;
  constraint?: string;
}

/**
 * Extrae informacion estable de un error Prisma (conocido o desconocido) sin
 * depender del texto completo del mensaje ni de stack traces. Extrae:
 *  - `code`: solo si el error es `PrismaClientKnownRequestError` (P200x).
 *  - `sqlstate`: SQLSTATE de 5 digitos si aparece en el mensaje del
 *    ConnectorError que Prisma anida (para CHECK typicamente `23514`).
 *  - `constraint`: nombre del constraint reportado por PostgreSQL / Prisma
 *    (soporta el formato de FK `... on the constraint: \`name\``, el de
 *    CHECK `check constraint "name"`, y `meta.field_name` de P2003).
 */
function extractErrorInfo(err: unknown): ExtractedError {
  const knownFkConstraintRegex = /constraint:\s*`?([A-Za-z0-9_]+)`?/;
  const namedCheckRegex = /check constraint\s+"([^"]+)"/i;
  const bareConstraintRegex = /constraint\s+"([^"]+)"/;
  const sqlstateRegex = /code:\s*"?(\d{5})"?/;

  const asKnown = err instanceof Prisma.PrismaClientKnownRequestError ? err : undefined;
  const asUnknown = err instanceof Prisma.PrismaClientUnknownRequestError ? err : undefined;

  if (!asKnown && !asUnknown) {
    return { isPrismaError: false, message: String(err) };
  }

  const message = (asKnown ?? asUnknown)!.message ?? '';
  const meta = (asKnown?.meta ?? {}) as Record<string, unknown>;
  const metaConstraint =
    typeof meta['constraint'] === 'string' ? (meta['constraint'] as string) : undefined;
  const metaFieldName =
    typeof meta['field_name'] === 'string' ? (meta['field_name'] as string) : undefined;

  const constraintFromMessage =
    namedCheckRegex.exec(message)?.[1] ??
    bareConstraintRegex.exec(message)?.[1] ??
    knownFkConstraintRegex.exec(message)?.[1];

  return {
    isPrismaError: true,
    code: asKnown?.code,
    message,
    sqlstate: sqlstateRegex.exec(message)?.[1],
    constraint: metaConstraint ?? metaFieldName ?? constraintFromMessage,
  };
}

/**
 * Espera que la operacion sea rechazada por PostgreSQL por VIOLACION DE FK.
 *
 * Reforzado tras auditoria (H-02R): sin rutas de falso positivo.
 * SEÑAL INEQUIVOCA REQUERIDA: `PrismaClientKnownRequestError` con
 * `code === 'P2003'` ("Foreign key constraint failed"). El helper NO acepta
 * jamas un `PrismaClientUnknownRequestError`, ni un error Prisma sin `code`,
 * ni un `code` distinto (P2002 unique, P2004 CHECK, etc.).
 *
 * Cuando `expectedConstraint` es proporcionado y el nombre del constraint
 * puede extraerse (via `meta.field_name`/`meta.constraint` o el mensaje),
 * exige coincidencia estricta. Si el nombre no puede extraerse, se acepta
 * el rechazo porque `P2003` **por si solo** ya es una señal inequivoca de
 * violacion de FK — nunca se acepta el rechazo si no hay P2003.
 */
async function expectForeignKeyRejection(
  operation: Promise<unknown>,
  opts: { expectedConstraint: string },
): Promise<void> {
  let didResolve = false;
  try {
    await operation;
    didResolve = true;
  } catch (err) {
    if (!(err instanceof Prisma.PrismaClientKnownRequestError)) {
      const errName =
        err instanceof Prisma.PrismaClientUnknownRequestError
          ? 'PrismaClientUnknownRequestError'
          : err instanceof Error
            ? err.constructor.name
            : typeof err;
      throw new Error(
        `[expectForeignKeyRejection] Expected Prisma P2003 (KnownRequestError) but received ${errName}: ${String(err)}`,
      );
    }
    if (err.code !== 'P2003') {
      throw new Error(
        `[expectForeignKeyRejection] Expected Prisma code=P2003 (foreign key constraint failed) but received code=${err.code}. message="${err.message}"`,
      );
    }
    const info = extractErrorInfo(err);
    if (info.constraint && info.constraint !== opts.expectedConstraint) {
      throw new Error(
        `[expectForeignKeyRejection] FK constraint reportado="${info.constraint}", esperado="${opts.expectedConstraint}". message="${err.message}"`,
      );
    }
    return;
  }
  if (didResolve) {
    throw new Error(
      '[expectForeignKeyRejection] PostgreSQL debio rechazar la operacion por FK compuesta, pero fue aceptada.',
    );
  }
}

/**
 * Espera que la operacion sea rechazada por PostgreSQL por VIOLACION DE
 * CHECK CONSTRAINT.
 *
 * Reforzado tras auditoria (H-02R): sin rutas de falso positivo. Prisma
 * 6.19.x envuelve SQLSTATE 23514 tipicamente como
 * `PrismaClientUnknownRequestError` (con el detalle del `ConnectorError` en
 * el mensaje), aunque tambien podria emitir un `PrismaClientKnownRequestError`
 * en versiones futuras — por eso ambos son admisibles a nivel de tipo.
 *
 * SEÑAL INEQUIVOCA REQUERIDA: al menos UNA de las dos evidencias siguientes
 * debe poder extraerse del error:
 *   (A) SQLSTATE == expectedSqlstate (por defecto '23514', `check_violation`).
 *   (B) nombre del constraint == expectedConstraint (por defecto,
 *       'cfdi_taxes_scope_concept_check').
 * Si NINGUNA puede extraerse, el helper FALLA con un mensaje claro. Si una
 * se extrae y NO coincide con la esperada, tambien FALLA.
 */
async function expectCheckConstraintRejection(
  operation: Promise<unknown>,
  opts: { expectedConstraint: string; expectedSqlstate?: string },
): Promise<void> {
  const expectedSqlstate = opts.expectedSqlstate ?? '23514';
  let didResolve = false;
  try {
    await operation;
    didResolve = true;
  } catch (err) {
    const isKnown = err instanceof Prisma.PrismaClientKnownRequestError;
    const isUnknown = err instanceof Prisma.PrismaClientUnknownRequestError;
    if (!isKnown && !isUnknown) {
      const errName = err instanceof Error ? err.constructor.name : typeof err;
      throw new Error(
        `[expectCheckConstraintRejection] Expected Prisma error (Known or Unknown) but received ${errName}: ${String(err)}`,
      );
    }
    const info = extractErrorInfo(err);

    // Mismatch en cualquier señal disponible -> fallo (nunca "aceptar en
    // silencio si otra evidencia no esta").
    if (info.sqlstate && info.sqlstate !== expectedSqlstate) {
      throw new Error(
        `[expectCheckConstraintRejection] Expected SQLSTATE=${expectedSqlstate} (check_violation) but received SQLSTATE=${info.sqlstate}. message="${info.message}"`,
      );
    }
    if (info.constraint && info.constraint !== opts.expectedConstraint) {
      throw new Error(
        `[expectCheckConstraintRejection] Expected CHECK constraint="${opts.expectedConstraint}" but received constraint="${info.constraint}". message="${info.message}"`,
      );
    }

    // Debe haber al menos UNA señal inequivoca coincidente (SQLSTATE o
    // constraint name). Sin ninguna, no hay evidencia suficiente de que el
    // rechazo provenga del CHECK esperado — el helper falla explicitamente.
    const sqlstateMatched = info.sqlstate === expectedSqlstate;
    const constraintMatched = info.constraint === opts.expectedConstraint;
    if (!sqlstateMatched && !constraintMatched) {
      throw new Error(
        `[expectCheckConstraintRejection] Expected SQLSTATE ${expectedSqlstate} or constraint ${opts.expectedConstraint} but neither could be extracted from the Prisma error. message="${info.message}"`,
      );
    }
    return;
  }
  if (didResolve) {
    throw new Error(
      '[expectCheckConstraintRejection] PostgreSQL debio rechazar la operacion por CHECK, pero fue aceptada.',
    );
  }
}

// --------------------------------------------------------------------------
// Fixture + tests.
// --------------------------------------------------------------------------

describe.skipIf(!isDatabaseAvailable)('cfdi-tax constraints (E5-S1-T09)', () => {
  const testId = randomUUID().replaceAll('-', '').slice(0, 12);
  const FIXTURE_ROLE_DESCRIPTION = `ADMINISTRADOR (fixture E5-S1-T09 ${testId}).`;
  const FK_TRIPLE_CONSTRAINT = 'cfdi_taxes_cfdi_concept_id_cfdi_id_company_id_fkey';
  const CHECK_CONSTRAINT = 'cfdi_taxes_scope_concept_check';

  const orgId = randomUUID();
  const companyId = randomUUID();
  const userId = randomUUID();
  const doc1Id = randomUUID();
  const doc2Id = randomUUID();
  const cfdi1Id = randomUUID();
  const cfdi2Id = randomUUID();
  const concept1Id = randomUUID();

  // Estado del Role (H-01): distinguir preexistente vs. creado por T09.
  let roleId: string | undefined;
  let roleCreatedByTest = false;
  let preExistingRoleSnapshot: {
    id: string;
    description: string;
    isSystem: boolean;
  } | null = null;

  beforeAll(async () => {
    // ---- Role ADMINISTRADOR (H-01) ----
    // findUnique por `name` (RoleName es @unique). Si existe se reutiliza
    // SIN modificar; si no existe se crea con una description propia y
    // rastreable, marcando `roleCreatedByTest = true` para eliminarlo
    // condicionalmente en teardown.
    const existing = await prisma.role.findUnique({
      where: { name: RoleName.ADMINISTRADOR },
    });
    if (existing) {
      roleId = existing.id;
      roleCreatedByTest = false;
      preExistingRoleSnapshot = {
        id: existing.id,
        description: existing.description,
        isSystem: existing.isSystem,
      };
    } else {
      const created = await prisma.role.create({
        data: {
          name: RoleName.ADMINISTRADOR,
          description: FIXTURE_ROLE_DESCRIPTION,
          isSystem: true,
        },
      });
      roleId = created.id;
      roleCreatedByTest = true;
    }

    // ---- Resto del fixture (arbol de dependencias hacia Cfdi/Concept) ----
    await prisma.organization.create({
      data: { id: orgId, name: `t09-org-${testId}` },
    });

    await prisma.company.create({
      data: {
        id: companyId,
        organizationId: orgId,
        name: `t09-company-${testId}`,
        businessActivity: 'T09 integration fixture',
      },
    });

    await prisma.user.create({
      data: {
        id: userId,
        email: `t09-${testId}@t09.local`,
        passwordHash: 't09-not-a-real-hash',
        firstName: 'T09',
        lastName: 'Fixture',
        accountStatus: UserStatus.ACTIVE,
        emailVerified: true,
      },
    });

    await prisma.membership.create({
      data: {
        userId,
        companyId,
        roleId,
        isOwner: true,
        membershipStatus: MembershipStatus.ACTIVE,
        acceptedAt: new Date(),
      },
    });

    await prisma.document.create({
      data: {
        id: doc1Id,
        companyId,
        uploadedByUserId: userId,
        originalFilename: `t09-${testId}-doc1.xml`,
        fileType: DocumentFileType.XML,
        mimeType: 'application/xml',
        storageReference: `t09-${testId}-doc1`,
      },
    });

    await prisma.document.create({
      data: {
        id: doc2Id,
        companyId,
        uploadedByUserId: userId,
        originalFilename: `t09-${testId}-doc2.xml`,
        fileType: DocumentFileType.XML,
        mimeType: 'application/xml',
        storageReference: `t09-${testId}-doc2`,
      },
    });

    await prisma.cfdi.create({
      data: {
        id: cfdi1Id,
        companyId,
        documentId: doc1Id,
        folioFiscal: `T09-${testId}-CFDI1`,
        rfcEmisor: 'AAA010101AAA',
        rfcReceptor: 'BBB010101BBB',
        issuedAt: new Date(),
        subtotal: '100.000000',
        total: '116.000000',
        currency: 'MXN',
        tipoComprobante: 'I',
        ambiguousFields: [],
      },
    });

    await prisma.cfdi.create({
      data: {
        id: cfdi2Id,
        companyId,
        documentId: doc2Id,
        folioFiscal: `T09-${testId}-CFDI2`,
        rfcEmisor: 'AAA010101AAA',
        rfcReceptor: 'BBB010101BBB',
        issuedAt: new Date(),
        subtotal: '200.000000',
        total: '232.000000',
        currency: 'MXN',
        tipoComprobante: 'I',
        ambiguousFields: [],
      },
    });

    await prisma.cfdiConcept.create({
      data: {
        id: concept1Id,
        companyId,
        cfdiId: cfdi1Id,
        position: 1,
        claveProdServ: '01010101',
        cantidad: '1.000000',
        claveUnidad: 'H87',
        descripcion: 'T09 fixture concept',
        valorUnitario: '100.000000',
        importe: '100.000000',
        objetoImp: '02',
      },
    });
  });

  afterAll(async () => {
    // Teardown resistente a fallos parciales de setup: cada delete usa
    // `deleteMany` filtrado por IDs propios de esta ejecucion (0 matches
    // no crashea) y esta protegido por try/finally global. El orden
    // respeta las FKs. El Role temporal, si aplica, se elimina AL FINAL
    // (despues de memberships/users/company/organization que podrian
    // referenciarlo) y solo si sigue sin dependencias.
    try {
      await prisma.cfdiTax.deleteMany({ where: { companyId } });
      await prisma.cfdiConcept.deleteMany({ where: { companyId } });
      await prisma.cfdi.deleteMany({ where: { companyId } });
      await prisma.document.deleteMany({ where: { companyId } });
      await prisma.membership.deleteMany({ where: { companyId } });
      await prisma.user.deleteMany({ where: { id: userId } });
      await prisma.company.deleteMany({ where: { id: companyId } });
      await prisma.organization.deleteMany({ where: { id: orgId } });

      // Role (H-01): SOLO eliminar si (a) fue creado por esta ejecucion,
      // (b) sigue existiendo con la MISMA description propia (guarda contra
      // que otro proceso lo haya recreado o modificado), (c) no tiene
      // ninguna membership ni rolePermission asociada.
      if (roleCreatedByTest && roleId) {
        const stillOwned = await prisma.role.findUnique({
          where: { id: roleId },
        });
        if (
          stillOwned &&
          stillOwned.description === FIXTURE_ROLE_DESCRIPTION &&
          stillOwned.name === RoleName.ADMINISTRADOR
        ) {
          const [memberships, rolePerms] = await Promise.all([
            prisma.membership.count({ where: { roleId } }),
            prisma.rolePermission.count({ where: { roleId } }),
          ]);
          if (memberships === 0 && rolePerms === 0) {
            await prisma.role.delete({ where: { id: roleId } });
          }
        }
      }
    } finally {
      await disconnectPrisma();
    }
  });

  describe('existencia real del CHECK cfdi_taxes_scope_concept_check', () => {
    it('el constraint existe en information_schema tras las migraciones', async () => {
      const rows = await prisma.$queryRaw<
        Array<{ constraint_name: string; table_name: string; constraint_type: string }>
      >`
        SELECT tc.constraint_name, tc.table_name, tc.constraint_type
        FROM information_schema.table_constraints tc
        WHERE tc.constraint_name = 'cfdi_taxes_scope_concept_check'
          AND tc.table_name = 'cfdi_taxes'
          AND tc.constraint_type = 'CHECK'
      `;
      expect(rows).toHaveLength(1);
      expect(rows[0]?.constraint_name).toBe('cfdi_taxes_scope_concept_check');
      expect(rows[0]?.table_name).toBe('cfdi_taxes');
      expect(rows[0]?.constraint_type).toBe('CHECK');
    });

    it('la definicion del CHECK cubre las tres columnas y ambos valores de scope', async () => {
      const rows = await prisma.$queryRaw<Array<{ check_clause: string }>>`
        SELECT cc.check_clause
        FROM information_schema.check_constraints cc
        WHERE cc.constraint_name = 'cfdi_taxes_scope_concept_check'
      `;
      expect(rows).toHaveLength(1);
      const clause = rows[0]?.check_clause ?? '';
      expect(clause).toMatch(/scope/);
      expect(clause).toMatch(/cfdi_concept_id/);
      expect(clause).toMatch(/concept_slot/);
      expect(clause).toMatch(/CFDI/);
      expect(clause).toMatch(/CONCEPT/);
    });
  });

  describe('G-28 — FK compuesta (cfdi_concept_id, cfdi_id, company_id)', () => {
    it('rechaza un CfdiTax cuyo cfdiConceptId pertenece a OTRO Cfdi (cross-cfdi, misma empresa)', async () => {
      const before = await prisma.cfdiTax.count({ where: { companyId } });

      // `cfdiId = cfdi2`, `cfdiConceptId = concept1` (que pertenece a cfdi1).
      // La FK compuesta de 3 columnas
      //   (cfdi_concept_id, cfdi_id, company_id)
      //   -> cfdi_concepts(id, cfdi_id, company_id)
      // exige que el concepto pertenezca al MISMO cfdi. PostgreSQL debe
      // rechazar con code P2003.
      await expectForeignKeyRejection(
        prisma.cfdiTax.create({
          data: {
            companyId,
            cfdiId: cfdi2Id,
            cfdiConceptId: concept1Id, // concept de cfdi1 -> cross-cfdi
            scope: CfdiTaxScope.CONCEPT,
            conceptSlot: 1,
            position: 1,
            type: CfdiTaxType.TRANSFER,
            impuesto: '002',
            tipoFactor: 'Tasa',
            tasaOCuota: '0.160000',
            base: '100.000000',
            importe: '16.000000',
          },
        }),
        { expectedConstraint: FK_TRIPLE_CONSTRAINT },
      );

      const after = await prisma.cfdiTax.count({ where: { companyId } });
      expect(after).toBe(before);
      const stuck = await prisma.cfdiTax.count({
        where: { companyId, cfdiId: cfdi2Id, cfdiConceptId: concept1Id },
      });
      expect(stuck).toBe(0);
    });
  });

  describe('G-29 — CHECK cfdi_taxes_scope_concept_check (combinaciones invalidas)', () => {
    // Todos los casos usan `cfdiId = cfdi1` con `cfdiConceptId` bien nulo o
    // bien `concept1` (que pertenece a cfdi1) — AISLA el rechazo del CHECK
    // del rechazo de la FK. Cada caso usa un `position` distinto para que
    // la restriccion unique (company_id, cfdi_id, concept_slot, position)
    // no oculte el efecto del CHECK.
    const casosInvalidos = [
      {
        nombre: 'CASO 1 — scope=CFDI + cfdi_concept_id no nulo + concept_slot=0',
        scope: CfdiTaxScope.CFDI,
        cfdiConceptId: concept1Id,
        conceptSlot: 0,
        position: 101,
      },
      {
        nombre: 'CASO 2 — scope=CFDI + cfdi_concept_id nulo + concept_slot=1',
        scope: CfdiTaxScope.CFDI,
        cfdiConceptId: null as string | null,
        conceptSlot: 1,
        position: 102,
      },
      {
        nombre: 'CASO 3 — scope=CONCEPT + cfdi_concept_id nulo + concept_slot=1',
        scope: CfdiTaxScope.CONCEPT,
        cfdiConceptId: null as string | null,
        conceptSlot: 1,
        position: 103,
      },
      {
        nombre: 'CASO 4 — scope=CONCEPT + cfdi_concept_id valido + concept_slot=0',
        scope: CfdiTaxScope.CONCEPT,
        cfdiConceptId: concept1Id,
        conceptSlot: 0,
        position: 104,
      },
    ];

    for (const caso of casosInvalidos) {
      it(`rechaza ${caso.nombre}`, async () => {
        const before = await prisma.cfdiTax.count({ where: { companyId } });

        await expectCheckConstraintRejection(
          prisma.cfdiTax.create({
            data: {
              companyId,
              cfdiId: cfdi1Id,
              cfdiConceptId: caso.cfdiConceptId,
              scope: caso.scope,
              conceptSlot: caso.conceptSlot,
              position: caso.position,
              type: CfdiTaxType.TRANSFER,
              impuesto: '002',
              tipoFactor: 'Tasa',
              tasaOCuota: '0.160000',
              base: '100.000000',
              importe: '16.000000',
            },
          }),
          { expectedConstraint: CHECK_CONSTRAINT },
        );

        const after = await prisma.cfdiTax.count({ where: { companyId } });
        expect(after).toBe(before);
      });
    }
  });

  describe('G-29 — CHECK cfdi_taxes_scope_concept_check (combinaciones validas de control)', () => {
    it('VALIDACION A — acepta scope=CFDI + cfdi_concept_id nulo + concept_slot=0', async () => {
      const created = await prisma.cfdiTax.create({
        data: {
          companyId,
          cfdiId: cfdi1Id,
          cfdiConceptId: null,
          scope: CfdiTaxScope.CFDI,
          conceptSlot: 0,
          position: 1,
          type: CfdiTaxType.TRANSFER,
          impuesto: '002',
          tipoFactor: 'Tasa',
          tasaOCuota: '0.160000',
          base: '100.000000',
          importe: '16.000000',
        },
      });
      expect(created.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
      expect(created.scope).toBe(CfdiTaxScope.CFDI);
      expect(created.cfdiConceptId).toBeNull();
      expect(created.conceptSlot).toBe(0);
    });

    it('VALIDACION B — acepta scope=CONCEPT + cfdi_concept_id valido + concept_slot>0', async () => {
      const created = await prisma.cfdiTax.create({
        data: {
          companyId,
          cfdiId: cfdi1Id,
          cfdiConceptId: concept1Id,
          scope: CfdiTaxScope.CONCEPT,
          conceptSlot: 1,
          position: 1,
          type: CfdiTaxType.TRANSFER,
          impuesto: '002',
          tipoFactor: 'Tasa',
          tasaOCuota: '0.160000',
          base: '100.000000',
          importe: '16.000000',
        },
      });
      expect(created.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
      expect(created.scope).toBe(CfdiTaxScope.CONCEPT);
      expect(created.cfdiConceptId).toBe(concept1Id);
      expect(created.conceptSlot).toBe(1);
    });

    // Coherencia del Role (H-01): si preexistia debe seguir intacto, si lo
    // creamos, `roleCreatedByTest` debe estar en true.
    it('el Role ADMINISTRADOR fue reutilizado o creado consistentemente por T09', async () => {
      const role = await prisma.role.findUnique({
        where: { id: roleId! },
      });
      expect(role).not.toBeNull();
      if (preExistingRoleSnapshot) {
        // Preexistia: no debio mutarse.
        expect(roleCreatedByTest).toBe(false);
        expect(role!.id).toBe(preExistingRoleSnapshot.id);
        expect(role!.description).toBe(preExistingRoleSnapshot.description);
        expect(role!.isSystem).toBe(preExistingRoleSnapshot.isSystem);
      } else {
        // No preexistia: fue creado por T09 con la description propia.
        expect(roleCreatedByTest).toBe(true);
        expect(role!.description).toBe(FIXTURE_ROLE_DESCRIPTION);
      }
    });
  });
});
