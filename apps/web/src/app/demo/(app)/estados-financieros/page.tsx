import { FinancialStatementsView } from './financial-statements-view';

export const metadata = {
  title: 'Estados financieros — Prototipo ContaIA',
  description: 'Simulación de estados financieros del prototipo funcional de ContaIA.',
};

export default function DemoFinancialStatementsPage(): React.JSX.Element {
  return <FinancialStatementsView />;
}
