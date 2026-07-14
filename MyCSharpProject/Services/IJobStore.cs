using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public interface IJobStore
{
    IReadOnlyList<Job> Jobs { get; }
}
