namespace TabFoot.Api.Security
{
    using System.Threading;
    using System.Threading.Tasks;
    using ARVTech.DataAccess.Service.TabFoot.Interfaces;
    using Microsoft.Extensions.Configuration;
    using Microsoft.Extensions.DependencyInjection;
    using Microsoft.Extensions.Hosting;
    using Microsoft.Extensions.Logging;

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
            var username = this._configuration["AdministradorInicial:Username"];
            var password = this._configuration["AdministradorInicial:Password"];

            if (string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrWhiteSpace(username) ||
                string.IsNullOrWhiteSpace(password))
                return;

            using (var scope = this._serviceScopeFactory.CreateScope())
            {
                var wasCreated = await scope.ServiceProvider.GetRequiredService<IUsuarioService>().CreateInitialAdministratorAsync(
                    this._configuration["AdministradorInicial:Nome"] ?? "Administrador",
                    email,
                    this._configuration["AdministradorInicial:Username"] ?? "Admin",
                    password,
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