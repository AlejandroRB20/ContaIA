'use client';

import { Button, FormField, Input } from '@contaia/ui';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import { LogoIcon } from '../_components/logo-icon';
import { useDemoSession } from '../_lib/demo-session-context';

interface FieldErrors {
  correo?: string;
  contrasena?: string;
}

export function LoginView(): React.JSX.Element {
  const router = useRouter();
  const { login } = useDemoSession();

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [recordarSesion, setRecordarSesion] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function validate(): boolean {
    const nextErrors: FieldErrors = {};
    if (!correo.trim()) {
      nextErrors.correo = 'Ingresa tu correo electrónico.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      nextErrors.correo = 'El correo no tiene un formato válido.';
    }
    if (!contrasena) {
      nextErrors.contrasena = 'Ingresa tu contraseña.';
    } else if (contrasena.length < 6) {
      nextErrors.contrasena = 'La contraseña debe tener al menos 6 caracteres.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setFormError(null);
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (correo.trim().toLowerCase() === 'error@contaia.demo') {
        setFormError('Correo o contraseña incorrectos. Verifica tus datos e intenta de nuevo.');
        return;
      }
      login();
      router.push('/demo/seleccionar-empresa');
    }, 900);
  }

  function handleSimulatedAccess(): void {
    setFormError(null);
    login();
    router.push('/demo/seleccionar-empresa');
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <LogoIcon className="scale-125" />
        </div>

        <div className="border-border p-lg rounded-md border bg-white shadow-sm">
          <h1 className="text-foreground text-lg font-semibold">Inicia sesión</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Accede a tu copiloto contable y fiscal. Prototipo de demostración — ningún dato es real.
          </p>

          <form className="gap-md mt-6 flex flex-col" onSubmit={handleSubmit} noValidate>
            <FormField label="Correo electrónico" htmlFor="correo" error={errors.correo} required>
              <Input
                id="correo"
                type="email"
                autoComplete="email"
                placeholder="nombre@empresa.com"
                value={correo}
                onChange={(event) => setCorreo(event.target.value)}
              />
            </FormField>

            <div className="gap-xs flex flex-col">
              <label htmlFor="contrasena" className="text-foreground text-sm font-medium">
                Contraseña<span className="text-danger"> *</span>
              </label>
              <div className="relative">
                <Input
                  id="contrasena"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={contrasena}
                  onChange={(event) => setContrasena(event.target.value)}
                  hasError={Boolean(errors.contrasena)}
                  aria-describedby={errors.contrasena ? 'contrasena-error' : undefined}
                  className="pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="text-action focus-visible:ring-action absolute right-2 top-1/2 -translate-y-1/2 rounded-sm px-2 py-1 text-xs font-medium hover:underline focus-visible:outline-none focus-visible:ring-2"
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
              {errors.contrasena ? (
                <p id="contrasena-error" role="alert" className="text-danger text-sm">
                  {errors.contrasena}
                </p>
              ) : null}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="gap-xs text-foreground flex items-center">
                <input
                  type="checkbox"
                  checked={recordarSesion}
                  onChange={(event) => setRecordarSesion(event.target.checked)}
                  className="border-border text-action focus:ring-action h-4 w-4 rounded-sm"
                />
                Recordar sesión
              </label>
              <a href="#recuperar" className="text-action font-medium hover:underline">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {formError ? (
              <p role="alert" className="bg-danger/10 text-danger rounded-sm px-3 py-2 text-sm">
                {formError}
              </p>
            ) : null}

            <Button type="submit" variant="primary" isLoading={isLoading} className="w-full">
              Iniciar sesión
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="bg-border h-px flex-1" />
            <span className="text-muted-foreground text-xs">o</span>
            <div className="bg-border h-px flex-1" />
          </div>

          <Button variant="secondary" className="w-full" onClick={handleSimulatedAccess}>
            Acceso simulado (sin credenciales)
          </Button>

          <p className="text-muted-foreground mt-4 text-center text-xs">
            Escribe <span className="font-mono">error@contaia.demo</span> para ver el mensaje de
            error simulado.
          </p>
        </div>
      </div>
    </main>
  );
}
