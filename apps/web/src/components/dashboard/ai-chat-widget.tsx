'use client';

import { useRef, useState, type FormEvent } from 'react';

import { AssistantAvatar } from '@/components/brand/assistant-avatar';
import { MOCK_CHAT_ASSISTANT_GREETING, MOCK_CHAT_ASSISTANT_REPLY } from '@/lib/dashboard-mock-data';
import { DASHBOARD_COLORS, DASHBOARD_HOVER_INTERACTIVE } from '@/lib/dashboard-theme';

interface ChatMessage {
  readonly id: string;
  readonly role: 'assistant' | 'user';
  readonly text: string;
}

function initialMessages(): ChatMessage[] {
  return [{ id: 'assistant-greeting', role: 'assistant', text: MOCK_CHAT_ASSISTANT_GREETING }];
}

/**
 * Widget de chat mock (2026-08-23, alcance solo-frontend autorizado) — el
 * botón "Preguntar a ContaIA" del topbar (antes deshabilitado) ahora abre
 * este panel flotante. Sin backend de IA real: cualquier mensaje recibe
 * siempre la misma respuesta mock, dejando claro que la funcionalidad real
 * está pendiente. Vive dentro de `DashboardTopbar`, así que se comparte
 * entre `/demo`, `/[companyId]` y `/persona-fisica` sin duplicar código —
 * `position: fixed` lo posiciona en la esquina de la pantalla sin importar
 * dónde esté montado en el árbol.
 */
export function AiChatWidget(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState('');
  const idCounter = useRef(0);

  function nextId(prefix: string): string {
    idCounter.current += 1;
    return `${prefix}-${idCounter.current}`;
  }

  function handleSend(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setMessages((current) => [
      ...current,
      { id: nextId('user'), role: 'user', text },
      { id: nextId('assistant'), role: 'assistant', text: MOCK_CHAT_ASSISTANT_REPLY },
    ]);
    setDraft('');
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Cerrar asistente ContaIA' : 'Abrir asistente ContaIA'}
        className={`hidden items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold sm:inline-flex ${DASHBOARD_HOVER_INTERACTIVE}`}
        style={{ backgroundColor: DASHBOARD_COLORS.accentTint, color: DASHBOARD_COLORS.accent }}
      >
        <AssistantAvatar size={20} />
        Preguntar a ContaIA
      </button>

      {isOpen ? (
        <div
          role="dialog"
          aria-label="Chat con el asistente ContaIA"
          className="fixed bottom-5 right-5 z-40 flex h-[420px] w-[320px] flex-col overflow-hidden rounded-xl border shadow-lg"
          style={{
            backgroundColor: DASHBOARD_COLORS.cardBg,
            borderColor: DASHBOARD_COLORS.cardBorder,
          }}
        >
          <div
            className="flex items-center justify-between gap-2 border-b px-3 py-2.5"
            style={{ borderColor: DASHBOARD_COLORS.cardBorder }}
          >
            <div className="flex items-center gap-2">
              <AssistantAvatar size={28} />
              <div className="flex flex-col leading-tight">
                <span
                  className="text-[12.5px] font-bold"
                  style={{ color: DASHBOARD_COLORS.headingText }}
                >
                  Asistente ContaIA
                </span>
                <span className="text-[10.5px]" style={{ color: DASHBOARD_COLORS.success }}>
                  Demo · sin IA real todavía
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar"
              className={`hover:text-action rounded-md p-1 text-[16px] leading-none ${DASHBOARD_HOVER_INTERACTIVE}`}
              style={{ color: DASHBOARD_COLORS.mutedText }}
            >
              ×
            </button>
          </div>

          <ul className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-3">
            {messages.map((message) => (
              <li
                key={message.id}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-[12.5px] ${
                  message.role === 'user' ? 'self-end' : 'self-start'
                }`}
                style={
                  message.role === 'user'
                    ? { backgroundColor: DASHBOARD_COLORS.accent, color: '#FFFFFF' }
                    : {
                        backgroundColor: DASHBOARD_COLORS.accentTint,
                        color: DASHBOARD_COLORS.headingText,
                      }
                }
              >
                {message.text}
              </li>
            ))}
          </ul>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t px-3 py-2.5"
            style={{ borderColor: DASHBOARD_COLORS.cardBorder }}
          >
            <label htmlFor="ai-chat-input" className="sr-only">
              Escribe tu pregunta a ContaIA
            </label>
            <input
              id="ai-chat-input"
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Escribe tu pregunta…"
              className="flex-1 rounded-lg border px-3 py-1.5 text-[12.5px] outline-none"
              style={{
                borderColor: DASHBOARD_COLORS.cardBorder,
                color: DASHBOARD_COLORS.headingText,
                backgroundColor: DASHBOARD_COLORS.searchBg,
              }}
            />
            <button
              type="submit"
              aria-label="Enviar mensaje"
              disabled={!draft.trim()}
              className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${DASHBOARD_HOVER_INTERACTIVE}`}
              style={{ backgroundColor: DASHBOARD_COLORS.accent, color: '#FFFFFF' }}
            >
              Enviar
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
