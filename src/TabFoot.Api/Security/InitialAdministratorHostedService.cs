namespace TabFoot.Api.Security
{
    using ARVTech.DataAccess.Service.TabFoot.Interfaces;
    using Microsoft.Extensions.Configuration;
    using Microsoft.Extensions.DependencyInjection;
    using Microsoft.Extensions.Hosting;
    using Microsoft.Extensions.Logging;
    using System.Threading;
    using System.Threading.Tasks;

    public class InitialAdministratorHostedService : IHostedService
    {
        private readonly IServiceScopeFactory _serviceScopeFactory;

        private readonly IConfiguration _configuration;

        private readonly ILogger<InitialAdministratorHostedService> _logger;

        public InitialAdministratorHostedService(IServiceScopeFactory serviceScopeFactory, IConfiguration configuration, ILogger<InitialAdministratorHostedService> logger)
        {
            this._serviceScopeFactory = serviceScopeFactory;
            this._configuration = configuration;
            this._logger = logger;
        }

        public async Task StartAsync(CancellationToken cancellationToken)
        {
            var email = this._configuration["AdministradorInicial:Email"];
            var senha = this._configuration["AdministradorInicial:Senha"];

            if (string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrWhiteSpace(senha))
                return;

            using (var scope = this._serviceScopeFactory.CreateScope())
            {
                var wasCreated = await scope.ServiceProvider.GetRequiredService<IUsuarioService>().CreateInitialAdministratorAsync(
                    this._configuration["AdministradorInicial:Nome"] ?? "Administrador",
                    email,
                    senha,
                    cancellationToken);

                if (wasCreated)
                    this._logger.LogWarning("Administrador inicial criado. Remova os secrets AdministradorInicial.");
            }
        }

        public Task StopAsync(CancellationToken cancellationToken)
        {
            return Task.CompletedTask;
        }
    }
}