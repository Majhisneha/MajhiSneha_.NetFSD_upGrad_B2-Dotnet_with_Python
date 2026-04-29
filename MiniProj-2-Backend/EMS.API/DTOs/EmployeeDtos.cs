using System.Collections;
using System.Collections.Generic;

namespace EMS.API.DTOs
{
    public class EmployeeRequestDto
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public required string Phone { get; set; }
        public DateTime JoinDate { get; set; }
        public required string Department { get; set; }
        public required string Designation { get; set; }
        public decimal Salary { get; set; }
        public required string Status { get; set; }
    }

    public class EmployeeResponseDto
    {
        public int Id { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public required string Phone { get; set; }
        public required string Department { get; set; }
        public required string Designation { get; set; }
        public decimal Salary { get; set; }
        public DateTime JoinDate { get; set; }
        public required string Status { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class EmployeeQueryParams
    {
        public string? Search { get; set; }
        public string? Department { get; set; }
        public string? Status { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 10;
    }

    
    public class PagedResult<T>

    {
        public List<T> Data { get; set; } = new List<T>();
        public int TotalCount { get; set; }
        public int Page { get; set; }
        public int PageSize { get; set; }
        public int TotalPages { get; set; }
        public bool HasNextPage { get; set; }
        public bool HasPreviousPage { get; set; }
    }

    public class DashboardSummaryDto
    {
        public int TotalEmployees { get; set; }
        public int ActiveCount { get; set; }
        public int InactiveCount { get; set; }
        public int TotalDepartments { get; set; }
        public List<DepartmentBreakdownDto> DepartmentBreakdown { get; set; } = new();
        public List<RecentEmployeeDto> RecentEmployees { get; set; } = new();
    }

    public class DepartmentBreakdownDto
    {
        public required string Department { get; set; }
        public int Count { get; set; }
    }

    public class RecentEmployeeDto
    {
        public int Id { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Designation { get; set; }
        public required string Department { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class AuthRequestDto
    {
        public required string Username { get; set; }
        public required string Password { get; set; }
    }

    public class AuthResponseDto
    {
        public required string Username { get; set; }
        public required string Role { get; set; }
        public required string Token { get; set; }
    }
}