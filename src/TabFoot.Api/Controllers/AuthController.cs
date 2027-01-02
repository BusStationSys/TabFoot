namespace TabFoot.Api.Controllers
{
    using System.Threading;
    using System.Threading.Tasks;
    using ARVTech.DataAccess.Contracts.TabFoot.Requests;
    using ARVTech.DataAccess.Contracts.TabFoot.Responses;
    using ARVTech.DataAccess.Service.TabFoot.Interfaces;
    using Microsoft.AspNetCore.Authorization;
    using Microsoft.AspNetCore.Http;
    using Microsoft.AspNetCore.Mvc;
    using Microsoft.AspNetCore.RateLimiting;
    using TabFoot.Api.Security;

    [ApiController]
    [Route("api/auth")]
    [Produces("application/json")]
    public class AuthController : ControllerBase
    {
        private readonly IUsuarioService _usuarioService;

        private readonly JwtTokenGenerator _jwtTokenGenerator;

        public AuthController(IUsuarioService usuarioService, JwtTokenGenerator jwtTokenGenerator)
        {
            this._usuarioService = usuarioService;
            this._jwtTokenGenerator = jwtTokenGenerator;
        }

        [HttpPost("login")]
        [AllowAnonymous]
        [EnableRateLimiting("login")]
        [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
        [ProducesResponseType<LoginResponse>(StatusCodes.Status200OK)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status401Unauthorized)]
        [ProducesResponseType(StatusCodes.Status429TooManyRequests)]
        public async Task<ActionResult<LoginResponse>> Login(LoginRequest request, CancellationToken cancellationToken)
        {
            var usuario = await this._usuarioService.AuthenticateAsync(request.Email,
                request.Senha,
                cancellationToken);

            if (usuario is null)
                return this.Problem(
                    statusCode: StatusCodes.Status401Unauthorized,
                    title: "Não autorizado.",
                    detail: "E-mail ou senha inválidos.");

            return this.Ok(new LoginResponse
            {
                AccessToken = this._jwtTokenGenerator.Generate(usuario),
                Usuario = usuario,
            });
        }
    }
}