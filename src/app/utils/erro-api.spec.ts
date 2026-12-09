import { HttpErrorResponse } from '@angular/common/http';
import { separarErros } from './erro-api';

describe('separarErros', () => {
  it('trata texto puro como erro geral', () => {
    expect(separarErros(new HttpErrorResponse({ error: 'Estoque insuficiente.', status: 400 })))
      .toEqual({ erroGeral: 'Estoque insuficiente.', erros: null });
  });

  it('trata objeto como erros de campo', () => {
    expect(separarErros(new HttpErrorResponse({ error: { nome: 'Obrigatório.' }, status: 400 })))
      .toEqual({ erroGeral: '', erros: { nome: 'Obrigatório.' } });
  });
});
