namespace TabFoot.Api.Security
{
    /// <summary>
    /// Codes of the permissions. Each one is the name of an authorization policy.
    /// </summary>
    public static class PermissionCodes
    {
        public const string CompeticoesConsultar = "competicoes.consultar";

        public const string CompeticoesGravar = "competicoes.gravar";

        public const string CompeticoesExcluir = "competicoes.excluir";

        public const string UsuariosGerenciar = "usuarios.gerenciar";

        public static readonly string[] All =
        [
            CompeticoesConsultar,
            CompeticoesGravar,
            CompeticoesExcluir,
            UsuariosGerenciar,
        ];
    }
}