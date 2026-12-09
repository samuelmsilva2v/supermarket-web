import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AuthInterceptor } from './auth.interceptor';
import { SessaoUsuarioService } from '../services/sessao-usuario.service';
import { endpoints } from '../configurations/environment';

describe('AuthInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let sessaoService: SessaoUsuarioService;
  let router: Router;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([AuthInterceptor])),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
    sessaoService = TestBed.inject(SessaoUsuarioService);
    router = TestBed.inject(Router);
    sessaoService.salvar({ id: '1', nome: 'João', username: 'joao', email: 'joao@teste.com', perfil: 'Operador', token: 'abc' });
  });

  afterEach(() => sessionStorage.clear());

  it('anexa o token nas chamadas à API', () => {
    http.get(endpoints.produto).subscribe();

    const req = httpTesting.expectOne(endpoints.produto);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush([]);
  });

  it('encerra a sessão e volta para o login quando a API responde 401', () => {
    spyOn(router, 'navigate');

    http.get(endpoints.produto).subscribe({ error: () => {} });
    httpTesting.expectOne(endpoints.produto).flush('Token inválido ou expirado.', { status: 401, statusText: 'Unauthorized' });

    expect(sessaoService.dados()).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/pages/autenticar-usuario']);
  });
});
