/**
 * Tipos del prototipo funcional visual de ContaIA (`/demo`). Exclusivos de
 * esta simulación — no representan contratos reales de API ni tipos de
 * `@contaia/types`. Ningún dato aquí descrito debe tratarse como cálculo
 * fiscal o contable definitivo.
 */

export interface DemoCompany {
  readonly id: string;
  readonly razonSocial: string;
  readonly rfc: string;
  readonly regimen: string;
  readonly rolUsuario: string;
  readonly ultimoAcceso: string;
  readonly colorAcento: string;
  readonly iniciales: string;
}

export type DemoDocumentStatus =
  'PROCESADO' | 'PROCESANDO' | 'PENDIENTE' | 'ERROR' | 'REVISION_NECESARIA';

export type DemoDocumentType = 'XML' | 'PDF' | 'EXCEL' | 'WORD';

export interface DemoDocument {
  readonly id: string;
  readonly nombre: string;
  readonly tipo: DemoDocumentType;
  readonly estado: DemoDocumentStatus;
  readonly fecha: string;
  readonly empresaId: string;
  readonly tamanoKb: number;
  readonly motivoError?: string;
}

export type DemoTaxScope = 'CFDI' | 'CONCEPTO';
export type DemoTaxType = 'TRASLADADO' | 'RETENIDO';

export interface DemoCfdiTax {
  readonly impuesto: string;
  readonly tipo: DemoTaxType;
  readonly tipoFactor: string;
  readonly tasaOCuota: string | null;
  readonly base: string | null;
  readonly importe: string | null;
}

export interface DemoCfdiConcept {
  readonly position: number;
  readonly claveProdServ: string;
  readonly descripcion: string;
  readonly cantidad: string;
  readonly claveUnidad: string;
  readonly valorUnitario: string;
  readonly importe: string;
  readonly impuestos: readonly DemoCfdiTax[];
}

export type DemoCfdiAlertSeverity = 'INFO' | 'ADVERTENCIA' | 'RIESGO';

export interface DemoCfdiAlert {
  readonly severidad: DemoCfdiAlertSeverity;
  readonly mensaje: string;
}

export interface DemoCfdi {
  readonly id: string;
  readonly uuid: string;
  readonly emisor: string;
  readonly rfcEmisor: string;
  readonly receptor: string;
  readonly rfcReceptor: string;
  readonly fecha: string;
  readonly subtotal: string;
  readonly totalImpuestos: string;
  readonly total: string;
  readonly moneda: string;
  readonly tipoComprobante: string;
  readonly documentoNombre: string;
  readonly alertas: readonly DemoCfdiAlert[];
  readonly conceptos: readonly DemoCfdiConcept[];
  readonly impuestosComprobante: readonly DemoCfdiTax[];
}

export interface DemoChatMessage {
  readonly id: string;
  readonly autor: 'usuario' | 'asistente';
  readonly texto: string;
  readonly hora: string;
  readonly fundamento?: string;
  readonly fuentes?: readonly string[];
  readonly confianza?: 'APROBADO' | 'REQUIERE_REVISION' | 'FUNDAMENTO_INSUFICIENTE';
}

export interface DemoQuickIndicator {
  readonly etiqueta: string;
  readonly valor: string;
  readonly variacion?: string;
  readonly tendencia?: 'up' | 'down' | 'flat';
  readonly tono?: 'neutral' | 'success' | 'warning' | 'danger';
}

export interface DemoActivityItem {
  readonly id: string;
  readonly texto: string;
  readonly hora: string;
  readonly tipo: 'documento' | 'cfdi' | 'ia' | 'sistema';
}

export interface DemoFinancialRow {
  readonly concepto: string;
  readonly actual: number;
  readonly anterior: number;
  readonly esTotal?: boolean;
}
