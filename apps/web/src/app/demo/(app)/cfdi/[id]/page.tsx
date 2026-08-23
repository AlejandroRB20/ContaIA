import { DEMO_CFDIS } from '../../../_lib/mock-data';

import { CfdiDetailView } from './cfdi-detail-view';

export const metadata = {
  title: 'Detalle de CFDI — Prototipo ContaIA',
  description: 'Detalle de un comprobante fiscal digital del prototipo funcional de ContaIA.',
};

export default async function DemoCfdiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element> {
  const { id } = await params;
  const cfdi = DEMO_CFDIS.find((item) => item.id === id) ?? null;
  return <CfdiDetailView cfdi={cfdi} />;
}
