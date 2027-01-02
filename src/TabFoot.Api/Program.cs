using System;
using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using ARVTech.DataAccess.Infrastructure.UnitOfWork.Interfaces;
using ARVTech.DataAccess.Infrastructure.UnitOfWork.SqlServer;
using ARVTech.DataAccess.Service.TabFoot;
using ARVTech.DataAccess.Service.TabFoot.Interfaces;
using ARVTech.DataAccess.Service.TabFoot.Mappings;
using ARVTech.Shared.Security.Implementations;
using ARVTech.Shared.Security.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.IdentityModel.Tokens;
using TabFoot.Api.Handlers;

var builder = WebApplication.CreateBuilder(args);

//   Checagem do User Secrets.
var userSecretsId = builder.Configuration["UserSecretsId"];

if (!string.IsNullOrWhiteSpace(userSecretsId))
    builder.Configuration.AddUserSecrets(userSecretsId);

//  Configuração do JWT.
var jwtKey = builder.Configuration["Jwt:Key"];
if (string.IsNullOrWhiteSpace(jwtKey))
    throw new InvalidOperationException("Configuração obrigatória ausente: Jwt:Key.");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(options =>
{
    options.MapInboundClaims = false;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Convert.FromBase64String(jwtKey)),
        ValidateIssuerSigningKey = true,
        ValidAlgorithms = [SecurityAlgorithms.HmacSha256],
        ClockSkew = TimeSpan.FromSeconds(30),
        NameClaimType = "name",
        RoleClaimType = "role",
    };
});

//  Tudo exigirá Login, exceto o que tiver [AllowAnonymous].
builder.Services.AddAuthorizationBuilder().SetFallbackPolicy(
    new AuthorizationPolicyBuilder().RequireAuthenticatedUser().Build())
        .AddPolicy("GerenciarUsuarios", policy => policy.RequireRole("Administrador"))
        .AddPolicy("ExcluirCadastros", policy => policy.RequireRole("Administrador"))
        .AddPolicy("GerenciarCadastros", policy => policy.RequireRole("Administrador", "Organizador"))
        .AddPolicy("LancarResultados", policy => policy.RequireRole("Administrador", "Organizador", "Mesario"));

//  Até 10 tentativas de login por minuto, por IP.
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    options.AddPolicy("login", httpContext =>
        RateLimitPartition.GetFixedWindowLimiter(
            httpContext.Connection.RemoteIpAddress?.ToString() ?? "desconhecido",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 10,
                Window = TimeSpan.FromMinutes(1),
            }));
});

//  Enums como texto no JSON dos controllers.
builder.Services.AddControllers().AddJsonOptions(options =>
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

//  Enums como texto no contrato OpenAPI.
builder.Services.ConfigureHttpJsonOptions(options =>
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<SqlExceptionHandler>();

builder.Services.AddAutoMapper(cfg => cfg.AddProfile<CompeticaoMappingProfile>());
builder.Services.AddSingleton<IUnitOfWork, UnitOfWorkSqlServer>();
builder.Services.AddScoped<ICompeticaoService, CompeticaoService>();

builder.Services.AddSingleton<IPepperProvider>(new PepperProvider(builder.Configuration["Security:Pepper"]));
builder.Services.AddSingleton<IPasswordHasher, Argon2IdPasswordHasher>();

var app = builder.Build();

app.UseExceptionHandler();

//  Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment() ||
    app.Environment.IsStaging())
{
    app.MapOpenApi().AllowAnonymous();  //  Senão o curl do contrato recebe 401.

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json",
            "TabFoot.Api");
    });
}

app.UseHttpsRedirection();

app.UseRateLimiter();

app.UseAuthentication();    //  Authentication DEVE ser executado antes do Authorization.

app.UseAuthorization();

app.MapControllers();

app.Run();