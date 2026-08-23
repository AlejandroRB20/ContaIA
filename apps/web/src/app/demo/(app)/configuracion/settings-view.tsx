'use client';

import { Button, Card, FormField, Input } from '@contaia/ui';
import { useState } from 'react';

import { useDemoSession } from '../../_lib/demo-session-context';
import { DEMO_USER } from '../../_lib/mock-data';
import { useToast } from '../../_lib/toast-context';

type Section =
  | 'perfil'
  | 'empresa'
  | 'usuarios'
  | 'roles'
  | 'notificaciones'
  | 'seguridad'
  | 'apariencia'
  | 'suscripcion';

const SECTIONS: Array<{ id: Section; label: string }> = [
  { id: 'perfil', label: 'Perfil' },
  { id: 'empresa', label: 'Empresa' },
  { id: 'usuarios', label: 'Usuarios' },
  { id: 'roles', label: 'Roles' },
  { id: 'notificaciones', label: 'Notificaciones' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'apariencia', label: 'Apariencia' },
  { id: 'suscripcion', label: 'Suscripción' },
];

const DEMO_MEMBERS = [
  { nombre: 'Alejandro Reyes', correo: 'alejandro.reyes@contaia.demo', rol: 'Administrador' },
  { nombre: 'María Fernanda López', correo: 'mf.lopez@contaia.demo', rol: 'Contador' },
  { nombre: 'Diego Hernández', correo: 'diego.hernandez@contaia.demo', rol: 'Auxiliar' },
];

const DEMO_ROLES = [
  {
    nombre: 'Administrador',
    descripcion: 'Control total de la Empresa, usuarios y configuración.',
  },
  { nombre: 'Contador', descripcion: 'Captura y aprueba pólizas, gestiona catálogo y CFDI.' },
  { nombre: 'Auxiliar', descripcion: 'Captura operativa; nunca aprueba.' },
  { nombre: 'Auditor', descripcion: 'Acceso de solo lectura para auditoría.' },
];

export function SettingsView(): React.JSX.Element {
  const { selectedCompany } = useDemoSession();
  const { showToast } = useToast();
  const [section, setSection] = useState<Section>('perfil');

  const [nombre, setNombre] = useState(DEMO_USER.nombre);
  const [telefono, setTelefono] = useState('55 1234 5678');

  const [notifCorreo, setNotifCorreo] = useState(true);
  const [notifDocumentos, setNotifDocumentos] = useState(true);
  const [notifAlertas, setNotifAlertas] = useState(false);

  const [mfa, setMfa] = useState(false);
  const [densidadCompacta, setDensidadCompacta] = useState(false);

  function handleSaveProfile(): void {
    showToast('Perfil actualizado (simulado).', 'success');
  }

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-md text-foreground text-xl font-semibold">Configuración</h1>

      <div className="gap-lg flex flex-col lg:flex-row">
        <nav aria-label="Secciones de configuración" className="lg:w-52 lg:shrink-0">
          <ul className="gap-xs flex flex-row overflow-x-auto lg:flex-col lg:overflow-visible">
            {SECTIONS.map((item) => (
              <li key={item.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setSection(item.id)}
                  aria-current={section === item.id ? 'page' : undefined}
                  className={`focus-visible:ring-action w-full rounded-sm px-3 py-2 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 ${
                    section === item.id
                      ? 'bg-action/10 text-action'
                      : 'text-foreground hover:bg-page'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-1">
          {section === 'perfil' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Perfil personal</h2>
              <div className="gap-md grid grid-cols-1 sm:grid-cols-2">
                <FormField label="Nombre completo" htmlFor="perfil-nombre">
                  <Input
                    id="perfil-nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </FormField>
                <FormField label="Correo electrónico" htmlFor="perfil-correo">
                  <Input id="perfil-correo" value={DEMO_USER.correo} disabled />
                </FormField>
                <FormField label="Teléfono" htmlFor="perfil-telefono">
                  <Input
                    id="perfil-telefono"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </FormField>
              </div>
              <Button variant="primary" className="mt-md" onClick={handleSaveProfile}>
                Guardar cambios
              </Button>
            </Card>
          ) : null}

          {section === 'empresa' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">
                Datos de la empresa activa
              </h2>
              <dl className="gap-sm flex flex-col text-sm">
                <Row label="Razón social" value={selectedCompany?.razonSocial ?? '—'} />
                <Row label="RFC" value={selectedCompany?.rfc ?? '—'} />
                <Row label="Régimen fiscal" value={selectedCompany?.regimen ?? '—'} />
                <Row label="Tu rol" value={selectedCompany?.rolUsuario ?? '—'} />
              </dl>
              <Button
                variant="secondary"
                className="mt-md"
                onClick={() => showToast('Función disponible próximamente.', 'info')}
              >
                Editar datos de la empresa
              </Button>
            </Card>
          ) : null}

          {section === 'usuarios' ? (
            <Card>
              <div className="mb-sm flex items-center justify-between">
                <h2 className="text-foreground text-sm font-semibold">Usuarios de la empresa</h2>
                <Button
                  variant="secondary"
                  onClick={() => showToast('Función disponible próximamente.', 'info')}
                >
                  Invitar usuario
                </Button>
              </div>
              <ul className="gap-sm flex flex-col">
                {DEMO_MEMBERS.map((member) => (
                  <li
                    key={member.correo}
                    className="border-border flex items-center justify-between rounded-sm border px-3 py-2 text-sm"
                  >
                    <div>
                      <p className="text-foreground font-medium">{member.nombre}</p>
                      <p className="text-muted-foreground text-xs">{member.correo}</p>
                    </div>
                    <span className="bg-page text-foreground rounded-sm px-2 py-1 text-xs font-medium">
                      {member.rol}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {section === 'roles' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Roles disponibles</h2>
              <ul className="gap-sm flex flex-col">
                {DEMO_ROLES.map((rol) => (
                  <li
                    key={rol.nombre}
                    className="border-border rounded-sm border px-3 py-2 text-sm"
                  >
                    <p className="text-foreground font-medium">{rol.nombre}</p>
                    <p className="text-muted-foreground text-xs">{rol.descripcion}</p>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {section === 'notificaciones' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Notificaciones</h2>
              <div className="gap-sm flex flex-col">
                <ToggleRow
                  label="Recibir notificaciones por correo"
                  checked={notifCorreo}
                  onChange={setNotifCorreo}
                />
                <ToggleRow
                  label="Avisarme cuando un documento termine de procesarse"
                  checked={notifDocumentos}
                  onChange={setNotifDocumentos}
                />
                <ToggleRow
                  label="Avisarme de alertas de riesgo en CFDI"
                  checked={notifAlertas}
                  onChange={setNotifAlertas}
                />
              </div>
            </Card>
          ) : null}

          {section === 'seguridad' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Seguridad</h2>
              <ToggleRow label="Verificación en dos pasos (MFA)" checked={mfa} onChange={setMfa} />
              <Button
                variant="secondary"
                className="mt-md"
                onClick={() => showToast('Función disponible próximamente.', 'info')}
              >
                Cambiar contraseña
              </Button>
            </Card>
          ) : null}

          {section === 'apariencia' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Apariencia</h2>
              <ToggleRow
                label="Densidad compacta en tablas"
                checked={densidadCompacta}
                onChange={setDensidadCompacta}
              />
              <p className="text-muted-foreground mt-2 text-xs">
                Este control es visual en la demostración; no cambia el tema real de la aplicación.
              </p>
            </Card>
          ) : null}

          {section === 'suscripcion' ? (
            <Card>
              <h2 className="mb-sm text-foreground text-sm font-semibold">Suscripción</h2>
              <p className="text-foreground text-sm">
                Plan actual: <span className="font-semibold">ContaIA Profesional (demo)</span>
              </p>
              <p className="text-muted-foreground mt-1 text-xs">
                3 de 5 usuarios utilizados · próxima renovación simulada: 1 de septiembre de 2026.
              </p>
              <Button
                variant="secondary"
                className="mt-md"
                onClick={() => showToast('Función disponible próximamente.', 'info')}
              >
                Cambiar plan
              </Button>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="border-border flex justify-between border-b pb-2 last:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground font-medium">{value}</dd>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}): React.JSX.Element {
  return (
    <label className="text-foreground flex items-center justify-between gap-4 py-1 text-sm">
      {label}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`focus-visible:ring-action relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
          checked ? 'bg-action' : 'bg-border'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </label>
  );
}
