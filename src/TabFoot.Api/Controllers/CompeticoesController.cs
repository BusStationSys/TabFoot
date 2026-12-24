namespace TabFoot.Api.Controllers
{
    using Microsoft.AspNetCore.Http;
    using Microsoft.AspNetCore.Http.HttpResults;
    using Microsoft.AspNetCore.Mvc;

    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class CompeticoesController : ControllerBase
    {
        [HttpGet]
        //[ProducesResponseType<IEnumerable<CompeticaoResponse>>(StatusCodes.Status200OK)]
        //public async Task<ActionResult<IEnumerable<CompeticaoResponse>>> Get(CancellationToken cancellationToken)
        public async Task<ActionResult<IEnumerable<string>>> Get(CancellationToken cancellationToken)
        {
            //var competicoes = await repository.ListarAsync(cancellationToken);

            //return Ok(competicoes.Select(CompeticaoResponse.De));
            return Ok();
        }

        [HttpGet("{id:guid}")]
        //[ProducesResponseType<CompeticaoResponse>(StatusCodes.Status200OK)]
        [ProducesResponseType<string>(StatusCodes.Status200OK)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        //public async Task<ActionResult<CompeticaoResponse>> Get(Guid id, CancellationToken cancellationToken)
        public async Task<ActionResult<string>> Get(Guid id, CancellationToken cancellationToken)
        {
            //var competicao = await repository.ObterPorIdAsync(id, cancellationToken);

            //if (competicao is null)
            //    return NotFound();

            //return Ok(CompeticaoResponse.De(competicao));
            return Ok();
        }

        [HttpPost]
        //[ProducesResponseType<CompeticaoResponse>(StatusCodes.Status201Created)]
        [ProducesResponseType<string>(StatusCodes.Status201Created)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        //public async Task<ActionResult<CompeticaoResponse>> Criar(CompeticaoRequest request, CancellationToken cancellationToken)
        public async Task<ActionResult<string>> Create(string request, CancellationToken cancellationToken)
        {
            //var agora = DateTimeOffset.UtcNow;

            //var competicao = new Competicao
            //{
            //    Id = Guid.NewGuid(),
            //    Descricao = request.Descricao.Trim(),
            //    DataInicio = request.DataInicio,
            //    DataTermino = request.DataTermino,
            //    PontoVitoria = request.PontoVitoria,
            //    PontoEmpate = request.PontoEmpate,
            //    DataHoraInclusao = agora,
            //    DataHoraUltimaAlteracao = agora
            //};

            //await repository.InserirAsync(competicao, cancellationToken);

            //return CreatedAtAction(nameof(ObterPorId), new { id = competicao.Id }, CompeticaoResponse.De(competicao));
            return Ok();
        }

        [HttpPut("{id:guid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        //public async Task<IActionResult> Atualizar(Guid id, CompeticaoRequest request, CancellationToken cancellationToken)
        public async Task<IActionResult> Put(Guid id, CancellationToken cancellationToken)
        {
            //var competicao = new Competicao
            //{
            //    Id = id,
            //    Descricao = request.Descricao.Trim(),
            //    DataInicio = request.DataInicio,
            //    DataTermino = request.DataTermino,
            //    PontoVitoria = request.PontoVitoria,
            //    PontoEmpate = request.PontoEmpate,
            //    DataHoraUltimaAlteracao = DateTimeOffset.UtcNow
            //};

            //var atualizou = await repository.AtualizarAsync(competicao, cancellationToken);

            //return atualizou ? NoContent() : NotFound();

            return NotFound();
        }

        [HttpDelete("{id:guid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType<ProblemDetails>(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
        {
            //var excluiu = await repository.ExcluirAsync(id, cancellationToken);

            //return excluiu ? NoContent() : NotFound();

            return NotFound();
        }
    }
}