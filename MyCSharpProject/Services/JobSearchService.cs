using MyCSharpProject.Helpers;
using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public class JobSearchService(IJobStore jobStore) : IJobSearchService
{
    public IReadOnlyList<JobSearchResult> Search(string query)
    {
        var queryTokens = TextTokenizerHelper.Tokenize(query);

        if (queryTokens.Count == 0)
        {
            return [];
        }

        var scoredJobs = jobStore.Jobs
            .Select(job => new JobSearchResult
            {
                Job = job,
                Score = JobSearchScoringHelper.CalculateScore(job, queryTokens, query)
            })
            .Where(result => result.Score > 0)
            .OrderByDescending(result => result.Score)
            .ThenBy(result => result.Job.Id)
            .ToList();

        return scoredJobs;
    }
}
