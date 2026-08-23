'use client';

import { Button } from '@contaia/ui';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type DragEvent } from 'react';

import { useToast } from '../../../_lib/toast-context';

type UploadStatus = 'subiendo' | 'completado' | 'error' | 'cancelado';

interface UploadEntry {
  readonly id: string;
  readonly file: File;
  progress: number;
  status: UploadStatus;
  errorMessage?: string;
}

const ACCEPTED_EXTENSIONS = ['.xml', '.pdf', '.xlsx', '.docx'];
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

function getExtension(fileName: string): string {
  const index = fileName.lastIndexOf('.');
  return index === -1 ? '' : fileName.slice(index).toLowerCase();
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function UploadView(): React.JSX.Element {
  const router = useRouter();
  const { showToast } = useToast();
  const [entries, setEntries] = useState<UploadEntry[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  useEffect(() => {
    const intervals = intervalsRef.current;
    return () => {
      intervals.forEach((interval) => clearInterval(interval));
    };
  }, []);

  const simulateUpload = useCallback((id: string) => {
    const interval = setInterval(() => {
      setEntries((current) =>
        current.map((entry) => {
          if (entry.id !== id || entry.status !== 'subiendo') {
            return entry;
          }
          const nextProgress = Math.min(100, entry.progress + Math.round(10 + Math.random() * 20));
          if (nextProgress >= 100) {
            clearInterval(intervalsRef.current.get(id));
            intervalsRef.current.delete(id);
            return { ...entry, progress: 100, status: 'completado' };
          }
          return { ...entry, progress: nextProgress };
        }),
      );
    }, 250);
    intervalsRef.current.set(id, interval);
  }, []);

  const addFiles = useCallback(
    (fileList: FileList) => {
      const newEntries: UploadEntry[] = Array.from(fileList).map((file) => {
        const id = `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const extension = getExtension(file.name);

        if (!ACCEPTED_EXTENSIONS.includes(extension)) {
          return {
            id,
            file,
            progress: 0,
            status: 'error',
            errorMessage: `Formato no permitido (${extension || 'sin extensión'}). Acepta XML, PDF, XLSX o DOCX.`,
          };
        }
        if (file.size > MAX_SIZE_BYTES) {
          return {
            id,
            file,
            progress: 0,
            status: 'error',
            errorMessage: 'El archivo supera el tamaño máximo de 10 MB para esta demostración.',
          };
        }
        return { id, file, progress: 0, status: 'subiendo' };
      });

      setEntries((current) => [...current, ...newEntries]);

      newEntries
        .filter((entry) => entry.status === 'subiendo')
        .forEach((entry) => simulateUpload(entry.id));
    },
    [simulateUpload],
  );

  function handleDrop(event: DragEvent<HTMLDivElement>): void {
    event.preventDefault();
    setIsDragging(false);
    if (event.dataTransfer.files.length > 0) {
      addFiles(event.dataTransfer.files);
    }
  }

  function handleCancel(id: string): void {
    const interval = intervalsRef.current.get(id);
    if (interval) {
      clearInterval(interval);
      intervalsRef.current.delete(id);
    }
    setEntries((current) =>
      current.map((entry) => (entry.id === id ? { ...entry, status: 'cancelado' } : entry)),
    );
  }

  function handleRemove(id: string): void {
    const interval = intervalsRef.current.get(id);
    if (interval) {
      clearInterval(interval);
      intervalsRef.current.delete(id);
    }
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }

  const completedCount = entries.filter((entry) => entry.status === 'completado').length;
  const canProcess = completedCount > 0 && !isProcessing;

  function handleProcess(): void {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      showToast(
        `${completedCount} documento(s) enviados a procesamiento. Podrás ver su estado en Documentos.`,
        'success',
      );
      router.push('/demo/documentos');
    }, 1200);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-foreground mb-1 text-xl font-semibold">Cargar documento</h1>
      <p className="mb-md text-muted-foreground text-sm">
        Arrastra tus archivos o selecciónalos desde tu equipo. Esta demostración no envía ningún
        archivo a un servidor real.
      </p>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-md border-2 border-dashed px-6 py-12 text-center transition-colors ${
          isDragging ? 'border-action bg-action/5' : 'border-border bg-white'
        }`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="mb-3"
        >
          <path
            d="M12 16V4m0 0 4 4m-4-4-4 4"
            stroke="#2F6FED"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
            stroke="#2F6FED"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-foreground text-sm font-medium">Arrastra tus archivos aquí</p>
        <p className="text-muted-foreground mt-1 text-xs">
          Acepta XML, PDF, XLSX y DOCX · máx. 10 MB
        </p>
        <Button variant="secondary" className="mt-4" onClick={() => inputRef.current?.click()}>
          Seleccionar archivos
        </Button>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".xml,.pdf,.xlsx,.docx"
          className="hidden"
          onChange={(event) => {
            if (event.target.files) {
              addFiles(event.target.files);
              event.target.value = '';
            }
          }}
        />
      </div>

      {entries.length > 0 ? (
        <ul className="gap-sm mt-md flex flex-col">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="border-border flex flex-col gap-2 rounded-md border bg-white p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-foreground truncate text-sm font-medium">{entry.file.name}</p>
                  <p className="text-muted-foreground text-xs">
                    {getExtension(entry.file.name).replace('.', '').toUpperCase() || 'Archivo'} ·{' '}
                    {formatSize(entry.file.size)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {entry.status === 'subiendo' ? (
                    <button
                      type="button"
                      onClick={() => handleCancel(entry.id)}
                      className="text-muted-foreground hover:text-danger text-xs font-medium"
                    >
                      Cancelar
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleRemove(entry.id)}
                    aria-label={`Eliminar ${entry.file.name}`}
                    className="text-muted-foreground hover:text-danger text-xs font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>

              {entry.status === 'subiendo' ? (
                <div className="bg-page h-1.5 w-full overflow-hidden rounded-full">
                  <div
                    className="bg-action h-full rounded-full transition-all"
                    style={{ width: `${entry.progress}%` }}
                  />
                </div>
              ) : entry.status === 'completado' ? (
                <p className="text-success text-xs font-medium">Carga completada</p>
              ) : entry.status === 'cancelado' ? (
                <p className="text-muted-foreground text-xs font-medium">Carga cancelada</p>
              ) : (
                <p className="text-danger text-xs font-medium">{entry.errorMessage}</p>
              )}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-md flex justify-end">
        <Button
          variant="primary"
          disabled={!canProcess}
          isLoading={isProcessing}
          onClick={handleProcess}
        >
          Procesar documentos ({completedCount})
        </Button>
      </div>
    </div>
  );
}
