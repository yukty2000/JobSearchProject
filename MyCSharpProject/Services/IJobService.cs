using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public interface IJobService
{
    IReadOnlyList<Job> GetAllJobs();
    Job? GetJobById(int id);
}
