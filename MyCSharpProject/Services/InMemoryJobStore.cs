using MyCSharpProject.Models;

namespace MyCSharpProject.Services;

public class InMemoryJobStore : IJobStore
{
    private static readonly List<Job> SeedJobs =
    [
        new Job
        {
            Id = 1,
            Name = "Senior .NET Backend Engineer",
            Description = "Build and maintain scalable APIs with ASP.NET Core and SQL Server.",
            SalaryMin = 140000,
            SalaryMax = 180000,
            MinYearsExperience = 5,
            Location = "Bangalore",
            Skills = ["C#", ".NET", "ASP.NET Core", "SQL Server", "Azure"]
        },
        new Job
        {
            Id = 2,
            Name = "Frontend React Developer",
            Description = "Develop responsive web interfaces with React and TypeScript.",
            SalaryMin = 90000,
            SalaryMax = 130000,
            MinYearsExperience = 3,
            Location = "Mumbai",
            Skills = ["React", "TypeScript", "JavaScript", "CSS", "REST APIs"]
        },
        new Job
        {
            Id = 3,
            Name = "Data Engineer",
            Description = "Design ETL pipelines and data models for analytics workloads.",
            SalaryMin = 120000,
            SalaryMax = 160000,
            MinYearsExperience = 4,
            Location = "Hyderabad",
            Skills = ["Python", "SQL", "ETL", "Spark", "Airflow"]
        },
        new Job
        {
            Id = 4,
            Name = "Junior Software Engineer",
            Description = "Contribute to product features and fix bugs across backend services.",
            SalaryMin = 60000,
            SalaryMax = 85000,
            MinYearsExperience = 1,
            Location = "Pune",
            Skills = ["C#", ".NET", "Git", "Unit Testing"]
        },
        new Job
        {
            Id = 5,
            Name = "DevOps Engineer",
            Description = "Automate CI/CD pipelines and manage containerized deployments.",
            SalaryMin = 130000,
            SalaryMax = 170000,
            MinYearsExperience = 4,
            Location = "Chennai",
            Skills = ["Docker", "Kubernetes", "Azure DevOps", "Terraform", "Linux"]
        },
        new Job
        {
            Id = 6,
            Name = "Machine Learning Engineer",
            Description = "Build, train, and deploy machine learning models for recommendation systems.",
            SalaryMin = 150000,
            SalaryMax = 200000,
            MinYearsExperience = 5,
            Location = "Bangalore",
            Skills = ["Python", "Machine Learning", "PyTorch", "MLOps", "Feature Engineering"]
        }
    ];

    public IReadOnlyList<Job> Jobs => SeedJobs;
}
