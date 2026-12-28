using ARVTech.DataAccess.Infrastructure.UnitOfWork.Interfaces;
using ARVTech.DataAccess.Infrastructure.UnitOfWork.SqlServer;
using ARVTech.DataAccess.Service.TabFoot;
using ARVTech.DataAccess.Service.TabFoot.Interfaces;
using ARVTech.DataAccess.Service.TabFoot.Mappings;
using TabFoot.Api.Handlers;

var builder = WebApplication.CreateBuilder(args);

//if (builder.Environment.IsStaging())
//    builder.Configuration.AddUserSecrets("tabfoot-api-staging");
//else if(builder.Environment.IsProduction())
//    builder.Configuration.AddUserSecrets("tabfoot-api-production");
//else
//    builder.Configuration.AddUserSecrets("tabfoot-api-development");

var userSecretsId = builder.Configuration["UserSecretsId"];

if (!string.IsNullOrWhiteSpace(userSecretsId))
    builder.Configuration.AddUserSecrets(userSecretsId);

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