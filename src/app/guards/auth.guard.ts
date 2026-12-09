import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from "@angular/router";
import { SessaoUsuarioService } from "../services/sessao-usuario.service";

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    constructor(private router: Router, private sessaoService: SessaoUsuarioService) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {

        if(!this.sessaoService.dados()) {
            this.router.navigate(['/pages/autenticar-usuario']);
            return false;
        }

        return true;
    }

}