import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AiChatWidget } from './ai-chat-widget';

describe('AiChatWidget', () => {
  it('abre el panel al pulsar "Preguntar a ContaIA" y muestra el saludo inicial', () => {
    render(<AiChatWidget />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Abrir asistente ContaIA' }));
    });

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Hola, soy tu asistente de ContaIA/i)).toBeInTheDocument();
  });

  it('cierra el panel al pulsar el botón de cerrar', () => {
    render(<AiChatWidget />);

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Abrir asistente ContaIA' }));
    });
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('envía un mensaje y muestra la respuesta mock, limpiando el campo de texto', () => {
    render(<AiChatWidget />);

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Abrir asistente ContaIA' }));
    });

    const input = screen.getByLabelText('Escribe tu pregunta a ContaIA') as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: '¿Cuánto ISR debo?' } });
      fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
    });

    expect(screen.getByText('¿Cuánto ISR debo?')).toBeInTheDocument();
    expect(screen.getByText(/Esta función estará disponible próximamente/i)).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  it('no permite enviar un mensaje vacío', () => {
    render(<AiChatWidget />);

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Abrir asistente ContaIA' }));
    });

    expect(screen.getByRole('button', { name: 'Enviar mensaje' })).toBeDisabled();
  });
});
