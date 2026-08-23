/**
 * Motor de respuestas locales del chat de demostración (`/demo/contaia`).
 * Coincidencia por palabra clave, sin IA real ni llamada externa — ver
 * limitaciones en `docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md`.
 */
import type { DemoChatMessage } from './types';

export interface ChatResponseTemplate {
  readonly texto: string;
  readonly fundamento?: string;
  readonly fuentes?: readonly string[];
  readonly confianza: DemoChatMessage['confianza'];
}

const KEYWORD_RESPONSES: ReadonlyArray<{
  readonly keywords: readonly string[];
  readonly template: ChatResponseTemplate;
}> = [
  {
    keywords: ['iva', 'valor agregado'],
    template: {
      texto:
        'El IVA trasladado de este periodo es de $77,168.00 (dato de demostración) y el acreditable de $31,940.00. La tasa general aplicada en tus CFDI recientes es del 16%.',
      fundamento:
        'Cálculo simulado a partir de los CFDI de demostración cargados en este prototipo.',
      fuentes: ['Ley del IVA, Art. 1 (referencia general)', 'CFDI de demostración F-1042, F-1043'],
      confianza: 'REQUIERE_REVISION',
    },
  },
  {
    keywords: ['isr'],
    template: {
      texto:
        'El ISR estimado del mes es de $54,650.00 (demostración). Este cálculo simulado no considera deducciones autorizadas específicas de tu régimen.',
      fundamento: 'Estimación simulada, no sustituye un cálculo fiscal real.',
      fuentes: ['LISR, Título IV (referencia general)'],
      confianza: 'FUNDAMENTO_INSUFICIENTE',
    },
  },
  {
    keywords: ['cfdi', 'factura', 'comprobante'],
    template: {
      texto:
        'Tienes 38 CFDI recibidos y 24 emitidos este periodo (demostración). El CFDI F-1043 quedó marcado para revisión porque su RFC receptor coincide con otro comprobante distinto.',
      fundamento:
        'Basado en los CFDI de demostración de este prototipo — revisa el detalle en la sección CFDI.',
      fuentes: ['CFDI de demostración F-1042, F-1043, F-0999'],
      confianza: 'APROBADO',
    },
  },
  {
    keywords: ['xml'],
    template: {
      texto:
        'El XML es el formato técnico del Comprobante Fiscal Digital. En ContaIA lo verás siempre bajo el nombre "CFDI", que es como lo reconoce tu equipo contable.',
      confianza: 'APROBADO',
    },
  },
  {
    keywords: ['deduccion', 'deducción', 'deducible'],
    template: {
      texto:
        'Una deducción autorizada reduce la base sobre la que se calcula el ISR. En esta demostración no se evalúa la deducibilidad real de ningún gasto — se requiere revisión de un contador.',
      fundamento: 'Respuesta educativa general, sin evaluar datos fiscales reales.',
      fuentes: ['LISR, Art. 27 (referencia general de requisitos de deducciones)'],
      confianza: 'FUNDAMENTO_INSUFICIENTE',
    },
  },
  {
    keywords: ['declaracion', 'declaración'],
    template: {
      texto:
        'Las declaraciones (mensual/anual) no se presentan todavía desde ContaIA en esta etapa del producto. Esta demo solo simula la vista de datos que las alimentarían.',
      confianza: 'FUNDAMENTO_INSUFICIENTE',
    },
  },
  {
    keywords: ['gracias', 'hola', 'buenas'],
    template: {
      texto:
        '¡Con gusto! Estoy aquí para ayudarte a entender tus datos fiscales y contables. Recuerda que esta es una demostración con datos ficticios.',
      confianza: 'APROBADO',
    },
  },
];

const DEFAULT_RESPONSE: ChatResponseTemplate = {
  texto:
    'No encontré una respuesta preparada para esa consulta en esta demostración. Prueba con palabras como "IVA", "ISR", "CFDI", "deducción", "declaración" o "factura".',
  confianza: 'FUNDAMENTO_INSUFICIENTE',
};

export function findChatResponse(userText: string): ChatResponseTemplate {
  const normalized = userText.toLowerCase();
  const match = KEYWORD_RESPONSES.find((entry) =>
    entry.keywords.some((keyword) => normalized.includes(keyword)),
  );
  return match?.template ?? DEFAULT_RESPONSE;
}

export const CHAT_QUICK_SUGGESTIONS: readonly string[] = [
  '¿Cuánto IVA tengo que trasladar este mes?',
  '¿Qué CFDI tienen alertas?',
  '¿Qué es una deducción autorizada?',
  '¿Cómo funciona el ISR estimado?',
];
