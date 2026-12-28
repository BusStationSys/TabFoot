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

//  Add services to the container.
builder.Services.AddControllers();

//  Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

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

app.UseRouting();

app.UseAuthentication();    //  Authentication DEVE ser executado antes do Authorization.
app.UseAuthorization();

app.UseEndpoints(endpoints =>
{
    endpoints.MapControllers();
});

app.Run();