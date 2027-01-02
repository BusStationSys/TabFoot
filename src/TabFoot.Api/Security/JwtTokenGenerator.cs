namespace TabFoot.Api.Security
{
    using System;
    using System.Security.Claims;
    using ARVTech.DataAccess.Contracts.TabFoot.Responses;
    using Microsoft.Extensions.Configuration;
    using Microsoft.IdentityModel.JsonWebTokens;
    using Microsoft.IdentityModel.Tokens;

    /// <summary>
    /// Creates the access token of an authenticated user.
    /// </summary>
    public class JwtTokenGenerator
    {
        private readonly IConfiguration _configuration;

        public JwtTokenGenerator(IConfiguration configuration)
        {
            this._configuration = configuration;
        }

        /// <summary>
        /// Generates a signed token with the identifier, name and role of the user.
        /// </summary>
        /// <param name="usuario">Authenticated user.</param>
        /// <returns>The signed token.</returns>
        public string Generate(UsuarioResponse usuario)
        {
            var now = DateTime.UtcNow;

            var key = new SymmetricSecurityKey(
                Convert.FromBase64String(this._configuration["Jwt:Key"]!));

            return new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
            {
                Issuer = this._configuration["Jwt:Issuer"],
                Audience = this._configuration["Jwt:Audience"],
                IssuedAt = now,
                NotBefore = now,
                Expires = now.AddMinutes(this._configuration.GetValue("Jwt:ExpirationMinutes", 15)),
                SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256),
                Subject = new ClaimsIdentity(
                [
                    new Claim("sub", usuario.Id.ToString()),
                    new Claim("name", usuario.Nome),
                    new Claim("role", usuario.Perfil.ToString()),
                ]),
            });
        }
    }
}