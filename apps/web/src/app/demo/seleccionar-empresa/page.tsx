import { CompanySelectorView } from './company-selector-view';

export const metadata = {
  title: 'Selecciona una empresa — Prototipo ContaIA',
  description: 'Selección de empresa activa del prototipo funcional de ContaIA.',
};

export default function DemoSelectCompanyPage(): React.JSX.Element {
  return <CompanySelectorView />;
}
