import { HttpErrorResponse } from '@angular/common/http';

// A API devolve texto puro para erros de regra de negócio e um objeto { campo: mensagem } para erros de validação.
export function separarErros(e: HttpErrorResponse): { erroGeral: string; erros: any } {
  return typeof e.error === 'string'
    ? { erroGeral: e.error, erros: null }
    : { erroGeral: '', erros: e.error };
}
