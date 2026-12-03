import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';

describe('Realtime Service Desk UI', () => {
  it('renders tenant rooms and displays messages for the active room', () => {
    render(<App />);

    expect(screen.getByText('Realtime Service Desk')).toBeInTheDocument();
    expect(screen.getAllByText('Mariana Souza').length).toBeGreaterThan(0);
    expect(
      screen.getByText(/portabilidade de 12 linhas corporativas/i),
    ).toBeInTheDocument();
  });

  it('filters rooms by channel', () => {
    render(<App />);

    const webchatButton = screen.getByRole('button', { name: 'WebChat' });
    fireEvent.click(webchatButton);

    expect(screen.getAllByText('Carlos Henrique').length).toBeGreaterThan(0);
    expect(screen.queryByText('Canal Interno — NOC')).not.toBeInTheDocument();
  });

  it('switches tenants and isolates rooms strictly per tenant', () => {
    render(<App />);

    const tenantSelect = screen.getByLabelText('Selecionar tenant');
    fireEvent.change(tenantSelect, { target: { value: 'nova-telecom' } });

    expect(screen.getAllByText('Fernanda Lima').length).toBeGreaterThan(0);
    expect(screen.queryByText('Mariana Souza')).not.toBeInTheDocument();
  });

  it('sends a new message in the active room and clears input', () => {
    render(<App />);

    const input = screen.getByLabelText('Mensagem') as HTMLInputElement;
    fireEvent.change(input, {
      target: { value: 'Protocolo confirmado com sucesso!' },
    });

    const submit = screen.getByRole('button', { name: /enviar/i });
    fireEvent.click(submit);

    expect(
      screen.getByText('Protocolo confirmado com sucesso!'),
    ).toBeInTheDocument();
    expect(input.value).toBe('');
  });
});
