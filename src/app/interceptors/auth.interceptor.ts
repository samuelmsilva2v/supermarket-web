import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, throwError } from "rxjs";
import { SessaoUsuarioService } from "../services/sessao-usuario.service";
import { supermarketApi } from "../configurations/environment";

export const AuthInterceptor : HttpInterceptorFn = (req, next) => {

    const sessaoService = inject(SessaoUsuarioService);
    const router = inject(Router);
    const usuario = sessaoService.dados();

    if(!req.url.includes(supermarketApi) || !usuario) {
        return next(req);
    }

    return next(req.clone({ setHeaders: { Authorization : 'Bearer ' + usuario.token } })).pipe(
        catchError((erro: HttpErrorResponse) => {
            // Token expirado ou usuário inativado: encerra a sessão em vez de deixar as telas falhando
            if (erro.status === 401) {
                sessaoService.limpar();
                router.navigate(['/pages/autenticar-usuario']);
            }
            return throwError(() => erro);
        })
    );
}
