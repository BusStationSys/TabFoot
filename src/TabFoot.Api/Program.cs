using System.Text.Json.Serialization;
using ARVTech.DataAccess.Infrastructure.UnitOfWork.Interfaces;
using ARVTech.DataAccess.Infrastructure.UnitOfWork.SqlServer;
using ARVTech.DataAccess.Service.TabFoot;
using ARVTech.DataAccess.Service.TabFoot.Interfaces;
using ARVTech.DataAccess.Service.TabFoot.Mappings;
using TabFoot.Api.Handlers;

var builder = WebApplication.CreateBuilder(args);

var userSecretsId = builder.Configuration["UserSecretsId"];

if (!string.IsNullOrWhiteSpace(userSecretsId))
    builder.Configuration.AddUserSecrets(userSecretsId);

//  Enums como texto no JSON dos controllers.
builder.Services.AddControllers().AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

//  Enums como texto no contrato OpenAPI.
builder.Services.ConfigureHttpJsonOptions(options =>
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<SqlExceptionHandler>();

builder.Services.AddAutoMapper(cfg => cfg.AddProfile<CompeticaoMappingProfile>());
builder.Services.AddSingleton<IUnitOfWork, UnitOfWorkSqlServer>();
builder.Services.AddScoped<ICompeticaoService, CompeticaoService>();

var app = builder.Build();

app.UseExceptionHandler();

//  Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment() ||
    app.Environment.IsStaging())
{
    app.MapOpenApi();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/openapi/v1.json",
            "TabFoot.Api");
    });
}

app.UseHttpsRedirection();

app.UseAuthentication();    //  Authentication DEVE ser executado antes do Authorization.

app.UseAuthorization();

app.MapControllers();

app.Run();