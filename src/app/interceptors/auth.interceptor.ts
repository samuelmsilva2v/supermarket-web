import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { SessaoUsuarioService } from "../services/sessao-usuario.service";
import { supermarketApi } from "../configurations/environment";

export const AuthInterceptor : HttpInterceptorFn = (req, next) => {

    const usuario = inject(SessaoUsuarioService).dados();

    if(req.url.includes(supermarketApi) && usuario) {
        return next(req.clone({ setHeaders: { Authorization : 'Bearer ' + usuario.token } }));
    }

    return next(req);
}
