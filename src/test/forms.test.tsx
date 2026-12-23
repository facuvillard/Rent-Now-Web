import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import Ayuda from 'components/Ayuda/Ayuda';
import Contacto from 'components/Landing/Contacto/Contacto';
import { renderAt, signIn } from './fixtures';
import { API, server } from './server';

const tooMany = () => HttpResponse.json({ message: 'Demasiados pedidos' }, { status: 429 });

describe('contacto y ayuda', () => {
  it('envía el contacto con la ubicación y avisa del límite', async () => {
    let body: { message?: string; phone?: string } = {};
    let calls = 0;
    server.use(
      http.post(`${API}/contact`, async ({ request }) => {
        body = (await request.json()) as typeof body;
        return ++calls === 1 ? new HttpResponse(null, { status: 204 }) : tooMany();
      }),
    );
    renderAt(<Contacto />);
    const fill = async () => {
      await userEvent.type(screen.getByRole('textbox', { name: /Nombre/ }), 'Ana');
      await userEvent.type(screen.getByRole('textbox', { name: /Apellido/ }), 'Pérez');
      await userEvent.type(screen.getByRole('textbox', { name: /mail|correo/i }), 'ana@test.com');
      await userEvent.type(screen.getByRole('textbox', { name: /Teléfono/ }), '3511234567');
      await userEvent.click(screen.getByRole('combobox', { name: /Provincia/ }));
      await userEvent.click(await screen.findByRole('option', { name: 'Córdoba' }));
      await userEvent.type(screen.getByRole('combobox', { name: /Ciudad/ }), 'Córdoba');
      await userEvent.type(screen.getByRole('textbox', { name: /Mensaje|consulta/i }), 'Tengo un complejo');
      await userEvent.click(screen.getByRole('button', { name: /Enviar/ }));
    };
    await fill();
    expect(await screen.findByText(/Gracias por contactarte/)).toBeInTheDocument();
    expect(body.phone).toBe('3511234567');
    expect(body.message).toContain('Ubicación: Córdoba, Córdoba');
    await fill();
    expect(await screen.findByText(/Probá de nuevo más tarde/)).toBeInTheDocument();
  });

  it('avisa del límite en ayuda', async () => {
    signIn();
    server.use(http.post(`${API}/help`, tooMany));
    renderAt(<Ayuda />);
    const boxes = screen.getAllByRole('textbox');
    await userEvent.type(boxes[boxes.length - 1], 'No veo mi complejo');
    await userEvent.click(screen.getByRole('button', { name: /Enviar/ }));
    expect(await screen.findByText(/Probá de nuevo más tarde/)).toBeInTheDocument();
  });
});
