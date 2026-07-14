using System.ComponentModel.DataAnnotations;

namespace MyCSharpProject.Models;

public class Job
{
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [MaxLength(5000)]
    public string Description { get; set; } = string.Empty;

    [Range(0, int.MaxValue)]
    public int SalaryMin { get; set; }

    [Range(0, int.MaxValue)]
    public int SalaryMax { get; set; }

    [Range(0, 50)]
    public int MinYearsExperience { get; set; }

    [MaxLength(200)]
    public string? Location { get; set; }

    public List<string> Skills { get; set; } = new();
}
