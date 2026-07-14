namespace MyCSharpProject.Models;

public class JobSearchResult
{
    public required Job Job { get; init; }
    public required int Score { get; init; }
}
