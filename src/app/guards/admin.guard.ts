import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from "@angular/router";
import { SessaoUsuarioService } from "../services/sessao-usuario.service";

@Injectable({
    providedIn: 'root'
})
export class AdminGuard implements CanActivate {

    constructor(private router: Router, private sessaoService: SessaoUsuarioService) { }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {

        if (this.sessaoService.dados()?.perfil !== 'Administrador') {
            this.router.navigate(['/pages/dashboard']);
            return false;
        }

        return true;
    }

}
