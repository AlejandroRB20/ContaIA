import type { DemoNavItem } from './nav-items';

const ICON_PATHS: Record<DemoNavItem['icon'], React.JSX.Element> = {
  inicio: (
    <path
      d="M4 11.5 12 5l8 6.5M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  documentos: (
    <path
      d="M7 3.5h7l4 4V19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z M14 3.5V8h4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  cfdi: (
    <path
      d="M5 4h14v16l-3.5-2-3.5 2-3.5-2L5 20V4Z M8.5 9h7M8.5 12.5h7M8.5 16h4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  calculadoras: (
    <path
      d="M6 3.5h12a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z M8 7h8M8 10.5h2M12 10.5h2M16 10.5h0M8 14h2M12 14h2M16 14h0M8 17.5h2M12 17.5h2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  estados: (
    <path d="M4 20V10M10 20V4M16 20v-7M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
  ),
  contaia: (
    <path
      d="M5 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 4v-4H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  config: (
    <path
      d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3H9.8l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-.9c.6.5 1.3.9 2 1.2l.4 2.6h4.4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

export function NavIcon({ icon }: { icon: DemoNavItem['icon'] }): React.JSX.Element {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="shrink-0"
    >
      {ICON_PATHS[icon]}
    </svg>
  );
}
