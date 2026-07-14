using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public class JobService(IJobStore jobStore) : IJobService
{
    public IReadOnlyList<Job> GetAllJobs()
    {
        return jobStore.Jobs;
    }

    public Job? GetJobById(int id)
    {
        return jobStore.Jobs.FirstOrDefault(job => job.Id == id);
    }
}
