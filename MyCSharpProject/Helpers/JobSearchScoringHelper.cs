using MyCSharpProject.Models;

namespace MyCSharpProject.Helpers;

public static class JobSearchScoringHelper
{
    private const int NameTokenScore = 5;
    private const int DescriptionTokenScore = 3;
    private const int SkillsTokenScore = 2;
    private const int ExactNameBonus = 8;

    public static int CalculateScore(Job job, HashSet<string> queryTokens, string originalQuery)
    {
        if (queryTokens.Count == 0)
        {
            return 0;
        }

        var nameTokens = TextTokenizerHelper.Tokenize(job.Name);
        var descriptionTokens = TextTokenizerHelper.Tokenize(job.Description);
        var skillsTokens = new HashSet<string>(
            job.Skills.SelectMany(skill => TextTokenizerHelper.Tokenize(skill)),
            StringComparer.OrdinalIgnoreCase);

        var score = 0;

        score += CountMatches(queryTokens, nameTokens) * NameTokenScore;
        score += CountMatches(queryTokens, descriptionTokens) * DescriptionTokenScore;
        score += CountMatches(queryTokens, skillsTokens) * SkillsTokenScore;

        if (!string.IsNullOrWhiteSpace(originalQuery) &&
            job.Name.Contains(originalQuery, StringComparison.OrdinalIgnoreCase))
        {
            score += ExactNameBonus;
        }

        return score;
    }

    private static int CountMatches(HashSet<string> queryTokens, HashSet<string> targetTokens)
    {
        return queryTokens.Count(targetTokens.Contains);
    }
}
