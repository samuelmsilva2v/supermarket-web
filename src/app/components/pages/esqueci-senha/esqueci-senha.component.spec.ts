import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { EsqueciSenhaComponent } from './esqueci-senha.component';
import { endpoints } from '../../../configurations/environment';

describe('EsqueciSenhaComponent', () => {
  let component: EsqueciSenhaComponent;
  let fixture: ComponentFixture<EsqueciSenhaComponent>;
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EsqueciSenhaComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EsqueciSenhaComponent);
    component = fixture.componentInstance;
    httpTesting = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('pede o código e depois redefine a senha com o e-mail informado', () => {
    component.form.setValue({ email: 'joao@teste.com' });
    component.onSubmit();
    httpTesting.expectOne(endpoints.esqueci_senha).flush(null);

    expect(component.etapa).toBe('codigo');

    component.codigoForm.setValue({ codigo: 'ABCD2345', novaSenha: 'NovaSenha@123' });
    component.onSubmitCodigo();

    const req = httpTesting.expectOne(endpoints.redefinir_senha);
    expect(req.request.body).toEqual({ email: 'joao@teste.com', codigo: 'ABCD2345', novaSenha: 'NovaSenha@123' });
    req.flush(null);

    expect(component.etapa).toBe('concluido');
  });
});
