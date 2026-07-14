using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public interface IJobSearchService
{
    IReadOnlyList<JobSearchResult> Search(string query);
}
