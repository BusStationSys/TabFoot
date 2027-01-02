namespace TabFoot.Api.Security
{
    using ARVTech.DataAccess.Contracts.TabFoot.Enums;
    using Microsoft.AspNetCore.Authorization;

    public static class PermissionPolicies
    {
        private const string ADMINISTRADOR = nameof(PerfilUsuarioEnum.Administrador);

        private const string ORGANIZADOR = nameof(PerfilUsuarioEnum.Organizador);

        private const string MESARIO = nameof(PerfilUsuarioEnum.Mesario);

        /// <summary>
        /// Registers one policy for each permission code.
        /// </summary>
        public static AuthorizationBuilder AddPermissionPolicies(this AuthorizationBuilder builder)
        {
            return builder
                .AddPolicy(PermissionCodes.CompeticoesConsultar, policy => policy.RequireRole(ADMINISTRADOR, ORGANIZADOR, MESARIO))
                .AddPolicy(PermissionCodes.CompeticoesGravar, policy => policy.RequireRole(ADMINISTRADOR, ORGANIZADOR))
                .AddPolicy(PermissionCodes.CompeticoesExcluir, policy => policy.RequireRole(ADMINISTRADOR))
                .AddPolicy(PermissionCodes.UsuariosGerenciar, policy => policy.RequireRole(ADMINISTRADOR));
        }
    }
}