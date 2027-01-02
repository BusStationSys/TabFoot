import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AuthenticationSession } from '../../../core/models/auth';
import { ApiService } from '../../../core/services/api';
import { LoginRequest, LoginResponse } from '../models/login';

@Service()
export class AuthApiService {
  private readonly api = inject(ApiService);

  login(request: LoginRequest): Observable<AuthenticationSession> {
    return this.api.post<LoginResponse, LoginRequest>('auth/login', request).pipe(
      map(({ accessToken, usuario }) => ({
        accessToken,
        user: { id: usuario.id, displayName: usuario.nome, roles: [usuario.perfil] },
      })),
    );
  }
}