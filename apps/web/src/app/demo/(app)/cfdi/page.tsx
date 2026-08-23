import { CfdiListView } from './cfdi-list-view';

export const metadata = {
  title: 'CFDI — Prototipo ContaIA',
  description: 'Listado de comprobantes fiscales del prototipo funcional de ContaIA.',
};

export default function DemoCfdiListPage(): React.JSX.Element {
  return <CfdiListView />;
}
