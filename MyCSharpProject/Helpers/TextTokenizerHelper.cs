using System.Text.RegularExpressions;

namespace MyCSharpProject.Helpers;

public static class TextTokenizerHelper
{
    private static readonly Regex TokenRegex = new("[a-z0-9+#.]+", RegexOptions.Compiled | RegexOptions.IgnoreCase);

    public static HashSet<string> Tokenize(string? text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        }

        var tokens = TokenRegex
            .Matches(text.ToLowerInvariant())
            .Select(match => match.Value)
            .Where(token => token.Length > 1);

        return new HashSet<string>(tokens, StringComparer.OrdinalIgnoreCase);
    }
}
