import { Button } from '@contaia/ui';

interface EmptyStateProps {
  readonly title: string;
  readonly description: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
}

/**
 * docs/13_DESIGN_SYSTEM.md sección 29: cada estado vacío responde qué
 * ocurre, por qué, y cuál es el siguiente paso — nunca solo una ilustración.
 */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps): React.JSX.Element {
  return (
    <div className="border-border gap-sm rounded-md border border-dashed px-6 py-12 text-center">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        className="mx-auto mb-3"
        aria-hidden="true"
      >
        <rect x="6" y="8" width="28" height="24" rx="3" stroke="#D8DCE3" strokeWidth="2" />
        <path d="M12 18h16M12 24h10" stroke="#D8DCE3" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <p className="text-foreground text-sm font-medium">{title}</p>
      <p className="text-muted-foreground mx-auto mt-1 max-w-sm text-sm">{description}</p>
      {actionLabel && onAction ? (
        <Button variant="primary" className="mt-4" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
