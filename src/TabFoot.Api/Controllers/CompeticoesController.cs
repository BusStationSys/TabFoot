namespace TabFoot.Api.Controllers
{
    using System;
    using System.Threading;
    using System.Threading.Tasks;
    using ARVTech.DataAccess.Contracts.TabFoot.FiltersRequests;
    using ARVTech.DataAccess.Contracts.TabFoot.Requests;
    using ARVTech.DataAccess.Contracts.TabFoot.Responses;
    using ARVTech.DataAccess.Domain.Common;
    using ARVTech.DataAccess.Service.TabFoot.Interfaces;
    using Microsoft.AspNetCore.Http;
    using Microsoft.AspNetCore.Mvc;

    [ApiController]
    [Route("api/competicoes")]  //  "api/[controller]".
    [Produces("application/json")]
    public class CompeticoesController : ControllerBase
    {
        private readonly ICompeticaoService _competicaoService;

        public CompeticoesController(ICompeticaoService competicaoService)
        {
            this._competicaoService = competicaoService;
        }

        [HttpGet]
        [ProducesResponseType<PagedResult<CompeticaoResponse>>(StatusCodes.Status200OK)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<PagedResult<CompeticaoResponse>>> Get([FromQuery] CompeticaoFilterRequest filterRequest, CancellationToken cancellationToken)
        {
            var competicoes = await this._competicaoService.GetPagedAsync(filterRequest,
                cancellationToken);

            return this.Ok(competicoes);
        }

        [HttpGet("{id:guid}", Name = "GetCompeticaoById")]
        [ProducesResponseType<CompeticaoResponse>(StatusCodes.Status200OK)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<CompeticaoResponse>> Get(Guid id, CancellationToken cancellationToken)
        {
            var competicao = await this._competicaoService.GetAsync(id,
                cancellationToken);

            if (competicao is null)
                return this.NotFound();

            return this.Ok(competicao);
        }

        [HttpPost]
        [ProducesResponseType<CompeticaoResponse>(StatusCodes.Status201Created)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<CompeticaoResponse>> Create(CompeticaoRequest request, CancellationToken cancellationToken)
        {
            var competicao = await this._competicaoService.CreateAsync(request,
                cancellationToken);

            return this.CreatedAtRoute("GetCompeticaoById",
                new
                {
                    id = competicao.Id,
                },
                competicao);
        }

        [HttpPut("{id:guid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Put(Guid id, CompeticaoRequest request, CancellationToken cancellationToken)
        {
            var competicao = await this._competicaoService.UpdateAsync(id,
                request,
                cancellationToken);

            return competicao is null ?
                this.NotFound() :
                this.NoContent();
        }

        [HttpDelete("{id:guid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
        {
            var wasDeleted = await this._competicaoService.DeleteAsync(id,
                cancellationToken);

            return wasDeleted ?
                this.NoContent() :
                this.NotFound();
        }
    }
}