import { redirect } from 'next/navigation';

/** Punto de entrada del prototipo — siempre inicia en el login simulado. */
export default function DemoIndexPage(): never {
  redirect('/demo/acceso');
}
