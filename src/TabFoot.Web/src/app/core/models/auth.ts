export interface AuthenticatedUser {
  readonly id: string;
  readonly displayName: string;
  readonly roles: readonly string[];
}

export interface AuthenticationSession {
  readonly user: AuthenticatedUser;
  readonly accessToken: string;
}
