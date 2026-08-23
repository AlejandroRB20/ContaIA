/**
 * Datos ficticios centralizados del prototipo `/demo`. Ningún valor aquí es
 * un cálculo fiscal o contable real — son datos de demostración para
 * visualizar el producto (ver `docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md`).
 */
import type {
  DemoActivityItem,
  DemoCfdi,
  DemoCompany,
  DemoDocument,
  DemoFinancialRow,
  DemoQuickIndicator,
} from './types';

export const DEMO_USER = {
  nombre: 'Alejandro Reyes',
  correo: 'alejandro.reyes@contaia.demo',
};

export const DEMO_COMPANIES: readonly DemoCompany[] = [
  {
    id: 'consultores-reyes',
    razonSocial: 'Consultores Reyes, S.A. de C.V.',
    rfc: 'CRE180512AB1',
    regimen: '601 - General de Ley Personas Morales',
    rolUsuario: 'Administrador',
    ultimoAcceso: 'Hoy, 09:14',
    colorAcento: '#2F6FED',
    iniciales: 'CR',
  },
  {
    id: 'comercializadora-puebla',
    razonSocial: 'Comercializadora Puebla, S.A. de C.V.',
    rfc: 'CPU210903KJ4',
    regimen: '601 - General de Ley Personas Morales',
    rolUsuario: 'Contador',
    ultimoAcceso: 'Ayer, 18:42',
    colorAcento: '#1E8E5A',
    iniciales: 'CP',
  },
  {
    id: 'persona-fisica-ae',
    razonSocial: 'Persona Física con Actividad Empresarial',
    rfc: 'REBA850214H2',
    regimen: '612 - Personas Físicas con Actividades Empresariales y Profesionales',
    rolUsuario: 'Auxiliar',
    ultimoAcceso: 'Hace 5 días',
    colorAcento: '#6D5BD0',
    iniciales: 'PF',
  },
];

export const DEMO_DOCUMENTS: readonly DemoDocument[] = [
  {
    id: 'doc-1',
    nombre: 'CFDI_F-1042_ConsultoresReyes.xml',
    tipo: 'XML',
    estado: 'PROCESADO',
    fecha: '2026-07-24',
    empresaId: 'consultores-reyes',
    tamanoKb: 18,
  },
  {
    id: 'doc-2',
    nombre: 'Estado_cuenta_julio.pdf',
    tipo: 'PDF',
    estado: 'PROCESANDO',
    fecha: '2026-07-25',
    empresaId: 'consultores-reyes',
    tamanoKb: 812,
  },
  {
    id: 'doc-3',
    nombre: 'CFDI_F-1043_ConsultoresReyes.xml',
    tipo: 'XML',
    estado: 'REVISION_NECESARIA',
    fecha: '2026-07-25',
    empresaId: 'consultores-reyes',
    tamanoKb: 21,
  },
  {
    id: 'doc-4',
    nombre: 'Nomina_junio.xlsx',
    tipo: 'EXCEL',
    estado: 'PROCESADO',
    fecha: '2026-07-20',
    empresaId: 'consultores-reyes',
    tamanoKb: 96,
  },
  {
    id: 'doc-5',
    nombre: 'Contrato_arrendamiento.docx',
    tipo: 'WORD',
    estado: 'PENDIENTE',
    fecha: '2026-07-26',
    empresaId: 'consultores-reyes',
    tamanoKb: 240,
  },
  {
    id: 'doc-6',
    nombre: 'CFDI_F-0998_Comercializadora.xml',
    tipo: 'XML',
    estado: 'ERROR',
    fecha: '2026-07-22',
    empresaId: 'comercializadora-puebla',
    tamanoKb: 15,
    motivoError: 'El archivo no contiene un Timbre Fiscal Digital válido.',
  },
  {
    id: 'doc-7',
    nombre: 'CFDI_F-0999_Comercializadora.xml',
    tipo: 'XML',
    estado: 'PROCESADO',
    fecha: '2026-07-23',
    empresaId: 'comercializadora-puebla',
    tamanoKb: 19,
  },
  {
    id: 'doc-8',
    nombre: 'Balanza_comprobacion_Q2.xlsx',
    tipo: 'EXCEL',
    estado: 'PROCESADO',
    fecha: '2026-07-18',
    empresaId: 'comercializadora-puebla',
    tamanoKb: 145,
  },
];

export const DEMO_CFDIS: readonly DemoCfdi[] = [
  {
    id: 'doc-1',
    uuid: 'A3F1E2B4-9C7D-4E21-8B0F-1234567890AB',
    emisor: 'Consultores Reyes, S.A. de C.V.',
    rfcEmisor: 'CRE180512AB1',
    receptor: 'Servicios Integrales del Bajío, S.A. de C.V.',
    rfcReceptor: 'SIB150330QW2',
    fecha: '2026-07-24 12:31:05',
    subtotal: '45,000.00',
    totalImpuestos: '7,200.00',
    total: '52,200.00',
    moneda: 'MXN',
    tipoComprobante: 'I — Ingreso',
    documentoNombre: 'CFDI_F-1042_ConsultoresReyes.xml',
    alertas: [{ severidad: 'INFO', mensaje: 'Comprobante validado sin observaciones.' }],
    conceptos: [
      {
        position: 1,
        claveProdServ: '80101504',
        descripcion: 'Servicios de consultoría en administración de empresas',
        cantidad: '1.00',
        claveUnidad: 'E48',
        valorUnitario: '45,000.00',
        importe: '45,000.00',
        impuestos: [
          {
            impuesto: 'IVA',
            tipo: 'TRASLADADO',
            tipoFactor: 'Tasa',
            tasaOCuota: '16.00%',
            base: '45,000.00',
            importe: '7,200.00',
          },
        ],
      },
    ],
    impuestosComprobante: [
      {
        impuesto: 'IVA',
        tipo: 'TRASLADADO',
        tipoFactor: 'Tasa',
        tasaOCuota: '16.00%',
        base: '45,000.00',
        importe: '7,200.00',
      },
    ],
  },
  {
    id: 'doc-3',
    uuid: 'B7C2D9F1-4A6E-4C33-9D12-ABCDEF012345',
    emisor: 'Consultores Reyes, S.A. de C.V.',
    rfcEmisor: 'CRE180512AB1',
    receptor: 'Grupo Industrial del Norte, S.A. de C.V.',
    rfcReceptor: 'GIN120815LM9',
    fecha: '2026-07-25 09:02:41',
    subtotal: '128,500.00',
    totalImpuestos: '18,275.00',
    total: '146,775.00',
    moneda: 'MXN',
    tipoComprobante: 'I — Ingreso',
    documentoNombre: 'CFDI_F-1043_ConsultoresReyes.xml',
    alertas: [
      {
        severidad: 'ADVERTENCIA',
        mensaje:
          'El campo "Régimen Fiscal Receptor" no pudo determinarse con certeza y quedó marcado como ambiguo.',
      },
      {
        severidad: 'RIESGO',
        mensaje:
          'El RFC receptor coincide con otro CFDI cargado con un folio distinto — requiere revisión antes de continuar.',
      },
    ],
    conceptos: [
      {
        position: 1,
        claveProdServ: '81112501',
        descripcion: 'Servicio de implementación de sistema contable',
        cantidad: '1.00',
        claveUnidad: 'E48',
        valorUnitario: '98,500.00',
        importe: '98,500.00',
        impuestos: [
          {
            impuesto: 'IVA',
            tipo: 'TRASLADADO',
            tipoFactor: 'Tasa',
            tasaOCuota: '16.00%',
            base: '98,500.00',
            importe: '15,760.00',
          },
        ],
      },
      {
        position: 2,
        claveProdServ: '81112505',
        descripcion: 'Capacitación de personal en el uso del sistema',
        cantidad: '1.00',
        claveUnidad: 'E48',
        valorUnitario: '30,000.00',
        importe: '30,000.00',
        impuestos: [
          {
            impuesto: 'IVA',
            tipo: 'TRASLADADO',
            tipoFactor: 'Tasa',
            tasaOCuota: '16.00%',
            base: '30,000.00',
            importe: '4,800.00',
          },
          {
            impuesto: 'ISR',
            tipo: 'RETENIDO',
            tipoFactor: 'Tasa',
            tasaOCuota: '10.00%',
            base: '30,000.00',
            importe: '3,000.00',
          },
        ],
      },
    ],
    impuestosComprobante: [
      {
        impuesto: 'IVA',
        tipo: 'TRASLADADO',
        tipoFactor: 'Tasa',
        tasaOCuota: '16.00%',
        base: '128,500.00',
        importe: '20,560.00',
      },
      {
        impuesto: 'ISR',
        tipo: 'RETENIDO',
        tipoFactor: 'Tasa',
        tasaOCuota: '10.00%',
        base: '30,000.00',
        importe: '3,000.00',
      },
    ],
  },
  {
    id: 'doc-7',
    uuid: 'C4D8E1A2-7F3B-4D55-8A99-FEDCBA987654',
    emisor: 'Comercializadora Puebla, S.A. de C.V.',
    rfcEmisor: 'CPU210903KJ4',
    receptor: 'Distribuidora Central, S.A. de C.V.',
    rfcReceptor: 'DCE100721RT3',
    fecha: '2026-07-23 16:47:12',
    subtotal: '9,850.00',
    totalImpuestos: '1,576.00',
    total: '11,426.00',
    moneda: 'MXN',
    tipoComprobante: 'I — Ingreso',
    documentoNombre: 'CFDI_F-0999_Comercializadora.xml',
    alertas: [{ severidad: 'INFO', mensaje: 'Comprobante validado sin observaciones.' }],
    conceptos: [
      {
        position: 1,
        claveProdServ: '24112004',
        descripcion: 'Papelería y artículos de oficina, paquete mensual',
        cantidad: '10.00',
        claveUnidad: 'H87',
        valorUnitario: '985.00',
        importe: '9,850.00',
        impuestos: [
          {
            impuesto: 'IVA',
            tipo: 'TRASLADADO',
            tipoFactor: 'Tasa',
            tasaOCuota: '16.00%',
            base: '9,850.00',
            importe: '1,576.00',
          },
        ],
      },
    ],
    impuestosComprobante: [
      {
        impuesto: 'IVA',
        tipo: 'TRASLADADO',
        tipoFactor: 'Tasa',
        tasaOCuota: '16.00%',
        base: '9,850.00',
        importe: '1,576.00',
      },
    ],
  },
];

export const DEMO_QUICK_INDICATORS: readonly DemoQuickIndicator[] = [
  {
    etiqueta: 'Ingresos del mes',
    valor: '$482,300.00',
    variacion: '+8.4% vs. mes anterior',
    tendencia: 'up',
    tono: 'success',
  },
  {
    etiqueta: 'IVA trasladado',
    valor: '$77,168.00',
    variacion: '+6.1% vs. mes anterior',
    tendencia: 'up',
    tono: 'neutral',
  },
  {
    etiqueta: 'IVA acreditable',
    valor: '$31,940.00',
    variacion: '-2.3% vs. mes anterior',
    tendencia: 'down',
    tono: 'neutral',
  },
  {
    etiqueta: 'ISR estimado',
    valor: '$54,650.00',
    variacion: 'Sin cambio relevante',
    tendencia: 'flat',
    tono: 'warning',
  },
  {
    etiqueta: 'CFDI recibidos',
    valor: '38',
    variacion: '+5 esta semana',
    tendencia: 'up',
    tono: 'neutral',
  },
  {
    etiqueta: 'CFDI emitidos',
    valor: '24',
    variacion: '+3 esta semana',
    tendencia: 'up',
    tono: 'neutral',
  },
  {
    etiqueta: 'Documentos pendientes',
    valor: '5',
    variacion: '2 requieren revisión',
    tendencia: 'flat',
    tono: 'danger',
  },
  {
    etiqueta: 'CFDI con alertas',
    valor: '2',
    variacion: '1 de riesgo alto',
    tendencia: 'flat',
    tono: 'danger',
  },
];

export const DEMO_RECOMMENDATIONS: readonly string[] = [
  'Tienes 2 CFDI con campos ambiguos pendientes de revisión antes del cierre del periodo.',
  'El folio F-1043 comparte RFC receptor con otro comprobante — te recomiendo revisarlo antes de continuar.',
  'Puedes acreditar el IVA de 3 documentos que aún no has clasificado en Documentos.',
];

export const DEMO_ACTIVITY: readonly DemoActivityItem[] = [
  {
    id: 'act-1',
    texto: 'Se procesó el CFDI F-1042 sin observaciones.',
    hora: 'Hace 20 min',
    tipo: 'cfdi',
  },
  {
    id: 'act-2',
    texto: 'ContaIA marcó el CFDI F-1043 para revisión.',
    hora: 'Hace 1 h',
    tipo: 'ia',
  },
  { id: 'act-3', texto: 'Se cargó Estado_cuenta_julio.pdf.', hora: 'Hace 2 h', tipo: 'documento' },
  {
    id: 'act-4',
    texto: 'Se generó el estado de resultados de julio (demo).',
    hora: 'Ayer',
    tipo: 'sistema',
  },
];

export const DEMO_INCOME_STATEMENT: readonly DemoFinancialRow[] = [
  { concepto: 'Ingresos por servicios', actual: 482300, anterior: 445100 },
  { concepto: 'Otros ingresos', actual: 12500, anterior: 9800 },
  { concepto: 'Total de ingresos', actual: 494800, anterior: 454900, esTotal: true },
  { concepto: 'Costo de ventas', actual: -186200, anterior: -171400 },
  { concepto: 'Utilidad bruta', actual: 308600, anterior: 283500, esTotal: true },
  { concepto: 'Gastos de administración', actual: -98400, anterior: -92100 },
  { concepto: 'Gastos de venta', actual: -54200, anterior: -49800 },
  { concepto: 'Utilidad de operación', actual: 156000, anterior: 141600, esTotal: true },
  { concepto: 'Impuestos estimados', actual: -46800, anterior: -42480 },
  { concepto: 'Utilidad neta', actual: 109200, anterior: 99120, esTotal: true },
];

export const DEMO_BALANCE_SHEET: readonly DemoFinancialRow[] = [
  { concepto: 'Efectivo y equivalentes', actual: 312400, anterior: 268900 },
  { concepto: 'Cuentas por cobrar', actual: 184600, anterior: 201300 },
  { concepto: 'Total activo circulante', actual: 497000, anterior: 470200, esTotal: true },
  { concepto: 'Activo fijo neto', actual: 620000, anterior: 645000 },
  { concepto: 'Total activo', actual: 1117000, anterior: 1115200, esTotal: true },
  { concepto: 'Proveedores', actual: 156200, anterior: 148900 },
  { concepto: 'Impuestos por pagar', actual: 54650, anterior: 51200 },
  { concepto: 'Total pasivo', actual: 210850, anterior: 200100, esTotal: true },
  { concepto: 'Capital social', actual: 700000, anterior: 700000 },
  { concepto: 'Resultados acumulados', actual: 206150, anterior: 215100 },
  { concepto: 'Total capital contable', actual: 906150, anterior: 915100, esTotal: true },
];

export const DEMO_CASH_FLOW: readonly DemoFinancialRow[] = [
  { concepto: 'Flujo de operación', actual: 138400, anterior: 121300 },
  { concepto: 'Flujo de inversión', actual: -42000, anterior: -18500 },
  { concepto: 'Flujo de financiamiento', actual: -15000, anterior: -15000 },
  { concepto: 'Incremento neto en efectivo', actual: 81400, anterior: 87800, esTotal: true },
];

export const DEMO_MONTHLY_TREND: readonly { mes: string; valor: number }[] = [
  { mes: 'Feb', valor: 356000 },
  { mes: 'Mar', valor: 378500 },
  { mes: 'Abr', valor: 401200 },
  { mes: 'May', valor: 392800 },
  { mes: 'Jun', valor: 445100 },
  { mes: 'Jul', valor: 482300 },
];
