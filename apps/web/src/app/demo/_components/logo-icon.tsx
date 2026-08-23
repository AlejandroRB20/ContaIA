/**
 * PLACEHOLDER del logotipo oficial de ContaIA — "el icono con la gráfica"
 * (identidad de marca, ver `docs/frontend/CONTAIA_FUNCTIONAL_PROTOTYPE.md`,
 * sección "Assets pendientes"). Este SVG es una aproximación deliberadamente
 * simple para el prototipo; el asset final (SVG vectorial de diseño) debe
 * colocarse en `apps/web/public/brand/logo.svg` y sustituir este
 * componente — nunca el personaje del asistente (`assistant-avatar.tsx`),
 * que es un elemento visual distinto y no debe usarse como logotipo
 * principal.
 */
interface LogoIconProps {
  readonly className?: string;
  readonly withWordmark?: boolean;
}

export function LogoIcon({ className, withWordmark = true }: LogoIconProps): React.JSX.Element {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="ContaIA"
      >
        <rect width="28" height="28" rx="7" fill="#1B3A6B" />
        <path
          d="M6 19.5L11 13.5L15 16.5L22 8"
          stroke="#F7F8FA"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M22 8H17.5" stroke="#2F6FED" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M22 8V12.5" stroke="#2F6FED" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {withWordmark ? (
        <span className="text-foreground text-base font-semibold tracking-tight">ContaIA</span>
      ) : null}
    </span>
  );
}
