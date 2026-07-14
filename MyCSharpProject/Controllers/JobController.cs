using Microsoft.AspNetCore.Mvc;
using MyCSharpProject.Models;
using MyCSharpProject.Services;

namespace MyCSharpProject.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JobController : ControllerBase
{
    private readonly IJobService _jobService;
    private readonly IJobSearchService _jobSearchService;

    public JobController(IJobService jobService, IJobSearchService jobSearchService)
    {
        _jobService = jobService;
        _jobSearchService = jobSearchService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<Job>), StatusCodes.Status200OK)]
    public ActionResult<IReadOnlyList<Job>> GetAllJobs()
    {
        var jobs = _jobService.GetAllJobs();
        return Ok(jobs);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(Job), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<Job> GetJobById([FromRoute] int id)
    {
        var job = _jobService.GetJobById(id);
        if (job is null)
        {
            return NotFound();
        }

        return Ok(job);
    }

    [HttpGet("search")]
    [ProducesResponseType(typeof(IReadOnlyList<JobSearchResult>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status400BadRequest)]
    public ActionResult<IReadOnlyList<JobSearchResult>> Search([FromQuery] string query)
    {
        if (string.IsNullOrWhiteSpace(query))
        {
            return BadRequest("Query is required.");
        }

        var results = _jobSearchService.Search(query);
        return Ok(results);
    }
}
