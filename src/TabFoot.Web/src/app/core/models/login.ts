export interface LoginRequest {
  readonly email: string;
  readonly senha: string;
}

export interface LoginResponse {
  readonly accessToken: string;
  readonly usuario: {
    readonly id: string;
    readonly nome: string;
    readonly perfil: string;
  };
}