'use client';

import { Button } from '@contaia/ui';
import { useEffect, useRef, useState, type FormEvent } from 'react';

import { AssistantAvatar } from '../../_components/assistant-avatar';
import { ConfidenceBadge } from '../../_components/confidence-badge';
import { CHAT_QUICK_SUGGESTIONS, findChatResponse } from '../../_lib/chat-responses';
import type { DemoChatMessage } from '../../_lib/types';

function nowLabel(): string {
  return new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
}

function createMessage(partial: Omit<DemoChatMessage, 'id' | 'hora'>): DemoChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    hora: nowLabel(),
    ...partial,
  };
}

const GREETING: DemoChatMessage = {
  id: 'greeting',
  autor: 'asistente',
  texto:
    'Hola, soy ContaIA. Puedo ayudarte a entender tus datos fiscales y contables de demostración. ¿Qué te gustaría revisar?',
  hora: nowLabel(),
  confianza: 'APROBADO',
};

export function ChatView(): React.JSX.Element {
  const [messages, setMessages] = useState<DemoChatMessage[]>([GREETING]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  function sendMessage(text: string): void {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage = createMessage({ autor: 'usuario', texto: trimmed });
    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = findChatResponse(trimmed);
      setIsTyping(false);
      setMessages((current) => [
        ...current,
        createMessage({
          autor: 'asistente',
          texto: response.texto,
          fundamento: response.fundamento,
          fuentes: response.fuentes,
          confianza: response.confianza,
        }),
      ]);
    }, 1100);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    sendMessage(input);
  }

  function handleClear(): void {
    setMessages([GREETING]);
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-8rem)] max-w-3xl flex-col lg:h-[calc(100dvh-6rem)]">
      <div className="mb-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AssistantAvatar size={36} />
          <div>
            <h1 className="text-foreground text-base font-semibold">ContaIA</h1>
            <p className="text-muted-foreground text-xs">Asistente de demostración · sin IA real</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="text-muted-foreground hover:text-danger text-xs font-medium"
        >
          Limpiar conversación
        </button>
      </div>

      <div
        ref={scrollRef}
        className="gap-md border-border flex flex-1 flex-col overflow-y-auto rounded-md border bg-white p-4"
      >
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        {isTyping ? (
          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            <AssistantAvatar size={24} />
            <span className="flex gap-1">
              <span className="bg-ai h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.2s]" />
              <span className="bg-ai h-1.5 w-1.5 animate-bounce rounded-full [animation-delay:-0.1s]" />
              <span className="bg-ai h-1.5 w-1.5 animate-bounce rounded-full" />
            </span>
            ContaIA está escribiendo…
          </div>
        ) : null}
      </div>

      <div className="mt-sm flex flex-wrap gap-2">
        {CHAT_QUICK_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => sendMessage(suggestion)}
            className="bg-ai/10 text-ai hover:bg-ai/20 rounded-full px-3 py-1.5 text-xs font-medium"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-sm flex gap-2">
        <label htmlFor="chat-input" className="sr-only">
          Escribe tu mensaje
        </label>
        <input
          id="chat-input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Pregúntale a ContaIA sobre IVA, ISR, CFDI…"
          className="border-border text-foreground placeholder:text-muted-foreground focus:ring-action h-11 flex-1 rounded-sm border bg-white px-3 text-sm focus:outline-none focus:ring-2"
        />
        <Button type="submit" variant="primary" disabled={!input.trim()}>
          Enviar
        </Button>
      </form>

      <p className="text-muted-foreground mt-2 text-center text-xs">
        Esta demostración no sustituye la asesoría de un contador o abogado fiscal certificado.
      </p>
    </div>
  );
}

function ChatBubble({ message }: { message: DemoChatMessage }): React.JSX.Element {
  const isUser = message.autor === 'usuario';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="bg-action max-w-[80%] rounded-md rounded-br-sm px-3 py-2 text-sm text-white">
          {message.texto}
          <div className="mt-1 text-right text-[10px] text-white/70">{message.hora}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start gap-2">
      <AssistantAvatar size={28} className="mt-1 shrink-0" />
      <div className="border-ai/30 max-w-[85%] rounded-md rounded-bl-sm border bg-white p-3 shadow-sm">
        <p className="text-foreground text-sm">{message.texto}</p>

        {message.fundamento ? (
          <div className="border-border mt-2 border-t pt-2">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Fundamento</p>
            <p className="text-muted-foreground text-xs">{message.fundamento}</p>
          </div>
        ) : null}

        {message.fuentes && message.fuentes.length > 0 ? (
          <div className="mt-2">
            <p className="text-muted-foreground text-xs font-semibold uppercase">Fuentes</p>
            <ul className="text-action text-xs">
              {message.fuentes.map((fuente, index) => (
                <li key={index}>· {fuente}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-2 flex items-center justify-between">
          {message.confianza ? <ConfidenceBadge confidence={message.confianza} /> : <span />}
          <span className="text-muted-foreground text-[10px]">{message.hora}</span>
        </div>
      </div>
    </div>
  );
}
