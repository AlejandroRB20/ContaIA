'use client';

import { Button } from '@contaia/ui';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import { EmptyState } from '../../_components/empty-state';
import { TableSkeleton } from '../../_components/skeleton';
import { StatusBadge } from '../../_components/status-badge';
import { useDemoSession } from '../../_lib/demo-session-context';
import { DEMO_CFDIS, DEMO_DOCUMENTS } from '../../_lib/mock-data';
import { useToast } from '../../_lib/toast-context';
import type { DemoDocumentStatus, DemoDocumentType } from '../../_lib/types';

const STATUS_OPTIONS: Array<{ value: DemoDocumentStatus | 'TODOS'; label: string }> = [
  { value: 'TODOS', label: 'Todos los estados' },
  { value: 'PROCESADO', label: 'Procesado' },
  { value: 'PROCESANDO', label: 'Procesando' },
  { value: 'PENDIENTE', label: 'Pendiente' },
  { value: 'ERROR', label: 'Error' },
  { value: 'REVISION_NECESARIA', label: 'Revisión necesaria' },
];

const TYPE_OPTIONS: Array<{ value: DemoDocumentType | 'TODOS'; label: string }> = [
  { value: 'TODOS', label: 'Todos los tipos' },
  { value: 'XML', label: 'XML' },
  { value: 'PDF', label: 'PDF' },
  { value: 'EXCEL', label: 'Excel' },
  { value: 'WORD', label: 'Word' },
];

const PAGE_SIZE = 5;

export function DocumentsView(): React.JSX.Element {
  const { selectedCompany } = useDemoSession();
  const { showToast } = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<DemoDocumentStatus | 'TODOS'>('TODOS');
  const [typeFilter, setTypeFilter] = useState<DemoDocumentType | 'TODOS'>('TODOS');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timeout);
  }, []);

  const documentsForCompany = useMemo(
    () => DEMO_DOCUMENTS.filter((doc) => doc.empresaId === selectedCompany?.id),
    [selectedCompany],
  );

  const filteredDocuments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return documentsForCompany.filter((doc) => {
      const matchesQuery = normalized ? doc.nombre.toLowerCase().includes(normalized) : true;
      const matchesStatus = statusFilter === 'TODOS' || doc.estado === statusFilter;
      const matchesType = typeFilter === 'TODOS' || doc.tipo === typeFilter;
      return matchesQuery && matchesStatus && matchesType;
    });
  }, [documentsForCompany, query, statusFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredDocuments.length / PAGE_SIZE));
  const pageDocuments = filteredDocuments.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const allPageSelected =
    pageDocuments.length > 0 && pageDocuments.every((doc) => selectedIds.has(doc.id));

  function toggleSelection(id: string): void {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function toggleSelectAllOnPage(): void {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (allPageSelected) {
        pageDocuments.forEach((doc) => next.delete(doc.id));
      } else {
        pageDocuments.forEach((doc) => next.add(doc.id));
      }
      return next;
    });
  }

  function hasCfdiDetail(documentId: string): boolean {
    return DEMO_CFDIS.some((cfdi) => cfdi.id === documentId);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-md flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-foreground text-xl font-semibold">Documentos</h1>
          <p className="text-muted-foreground text-sm">{selectedCompany?.razonSocial}</p>
        </div>
        <Link href="/demo/documentos/cargar">
          <Button variant="primary">Cargar documento</Button>
        </Link>
      </div>

      <div className="mb-md flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="buscar-doc" className="sr-only">
          Buscar documentos
        </label>
        <input
          id="buscar-doc"
          type="search"
          placeholder="Buscar por nombre de archivo…"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          className="border-border text-foreground placeholder:text-muted-foreground focus:ring-action h-9 flex-1 rounded-sm border bg-white px-3 text-sm focus:outline-none focus:ring-2"
        />
        <select
          value={statusFilter}
          onChange={(event) => {
            setStatusFilter(event.target.value as DemoDocumentStatus | 'TODOS');
            setPage(1);
          }}
          className="border-border text-foreground focus:ring-action h-9 rounded-sm border bg-white px-2 text-sm focus:outline-none focus:ring-2"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={typeFilter}
          onChange={(event) => {
            setTypeFilter(event.target.value as DemoDocumentType | 'TODOS');
            setPage(1);
          }}
          className="border-border text-foreground focus:ring-action h-9 rounded-sm border bg-white px-2 text-sm focus:outline-none focus:ring-2"
        >
          {TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {selectedIds.size > 0 ? (
        <div className="mb-sm bg-action/10 text-action flex items-center justify-between rounded-sm px-3 py-2 text-sm">
          <span>{selectedIds.size} documento(s) seleccionado(s)</span>
          <button
            type="button"
            className="font-medium underline-offset-2 hover:underline"
            onClick={() => {
              showToast(`${selectedIds.size} documento(s) marcados para descarga.`, 'success');
              setSelectedIds(new Set());
            }}
          >
            Descargar selección
          </button>
        </div>
      ) : null}

      <div className="border-border overflow-x-auto rounded-md border bg-white">
        {isLoading ? (
          <div className="p-md">
            <TableSkeleton rows={5} />
          </div>
        ) : pageDocuments.length === 0 ? (
          <div className="p-md">
            <EmptyState
              title="No hay documentos que coincidan"
              description="Ajusta tu búsqueda o filtros, o carga un nuevo documento para esta empresa."
              actionLabel="Cargar documento"
              onAction={() =>
                showToast('Usa el botón "Cargar documento" en la parte superior.', 'info')
              }
            />
          </div>
        ) : (
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-border bg-page text-muted-foreground border-b text-xs uppercase">
              <tr>
                <th className="w-10 px-3 py-2">
                  <input
                    type="checkbox"
                    aria-label="Seleccionar todos los documentos de esta página"
                    checked={allPageSelected}
                    onChange={toggleSelectAllOnPage}
                    className="border-border text-action focus:ring-action h-4 w-4 rounded-sm"
                  />
                </th>
                <th className="px-3 py-2">Nombre</th>
                <th className="px-3 py-2">Tipo</th>
                <th className="px-3 py-2">Estado</th>
                <th className="px-3 py-2">Fecha</th>
                <th className="px-3 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pageDocuments.map((doc) => (
                <tr key={doc.id} className="border-border hover:bg-page border-b last:border-0">
                  <td className="px-3 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Seleccionar ${doc.nombre}`}
                      checked={selectedIds.has(doc.id)}
                      onChange={() => toggleSelection(doc.id)}
                      className="border-border text-action focus:ring-action h-4 w-4 rounded-sm"
                    />
                  </td>
                  <td className="text-foreground max-w-xs truncate px-3 py-3 font-medium">
                    {doc.nombre}
                  </td>
                  <td className="text-muted-foreground px-3 py-3">{doc.tipo}</td>
                  <td className="px-3 py-3">
                    <StatusBadge status={doc.estado} />
                    {doc.motivoError ? (
                      <p className="text-danger mt-1 text-xs">{doc.motivoError}</p>
                    ) : null}
                  </td>
                  <td className="text-muted-foreground px-3 py-3">{doc.fecha}</td>
                  <td className="px-3 py-3">
                    {hasCfdiDetail(doc.id) ? (
                      <Link
                        href={`/demo/cfdi/${doc.id}`}
                        className="text-action font-medium hover:underline"
                      >
                        Ver detalle
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="text-action font-medium hover:underline"
                        onClick={() => showToast('Función disponible próximamente.', 'info')}
                      >
                        Ver
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {!isLoading && filteredDocuments.length > 0 ? (
        <div className="mt-sm text-muted-foreground flex items-center justify-between text-sm">
          <span>
            Página {page} de {totalPages} · {filteredDocuments.length} documento(s)
          </span>
          <div className="gap-xs flex">
            <Button variant="secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Anterior
            </Button>
            <Button
              variant="secondary"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Siguiente
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
