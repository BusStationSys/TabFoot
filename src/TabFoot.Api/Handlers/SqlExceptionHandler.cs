namespace TabFoot.Api.Handlers
{
    using System;
    using System.Threading;
    using System.Threading.Tasks;
    using Microsoft.AspNetCore.Diagnostics;
    using Microsoft.AspNetCore.Http;
    using Microsoft.AspNetCore.Mvc;
    using Microsoft.Data.SqlClient;

    public class SqlExceptionHandler : IExceptionHandler
    {
        private const int CONSTRAINT_VIOLATION = 547;

        private readonly IProblemDetailsService _problemDetailsService;

        public SqlExceptionHandler(IProblemDetailsService problemDetailsService)
        {
            this._problemDetailsService = problemDetailsService;
        }

        public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
        {
            //  O 547 também ocorre em CHECK; no DELETE, ele indica registro vinculado.
            if (exception is not SqlException
                {
                    Number: CONSTRAINT_VIOLATION
                } ||
                !HttpMethods.IsDelete(httpContext.Request.Method))
                return false;

            httpContext.Response.StatusCode = StatusCodes.Status409Conflict;

            return await this._problemDetailsService.TryWriteAsync(new ProblemDetailsContext
            {
                HttpContext = httpContext,
                ProblemDetails = new ProblemDetails
                {
                    Status = StatusCodes.Status409Conflict,
                    Title = "Registro em uso.",
                    Detail = "O registro não pode ser excluído porque está vinculado a outros registros.",
                },
            });
        }
    }
}