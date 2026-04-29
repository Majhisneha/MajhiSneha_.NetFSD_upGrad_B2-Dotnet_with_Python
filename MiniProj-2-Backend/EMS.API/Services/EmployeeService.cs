using EMS.API.DTOs;
using EMS.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EMS.API.Services
{
    public class EmployeeService
    {
        private readonly IEmployeeRepository _repo;

        public EmployeeService(IEmployeeRepository repo)
        {
            _repo = repo;
        }

        public async Task<PagedResult<EmployeeResponseDto>> GetAll(EmployeeQueryParams parameters)
        {
            var query = _repo.Query();

            // 1. FILTERING
            if (!string.IsNullOrWhiteSpace(parameters.Search))
            {
                query = query.Where(e =>
                    e.FirstName.Contains(parameters.Search) ||
                    e.LastName.Contains(parameters.Search) ||
                    e.Email.Contains(parameters.Search));
            }

            if (!string.IsNullOrWhiteSpace(parameters.Department))
            {
                query = query.Where(e => e.Department == parameters.Department);
            }

            if (!string.IsNullOrWhiteSpace(parameters.Status))
            {
                query = query.Where(e => e.Status == parameters.Status);
            }

            // 2. SORTING
            query = query.OrderBy(e => e.LastName).ThenBy(e => e.FirstName);

            // 3. COUNT
            var totalCount = await query.CountAsync();

            // 4. PAGING
            query = query.Skip((parameters.Page - 1) * parameters.PageSize)
                         .Take(parameters.PageSize);

            // 5. EXECUTE & MAP
            var employees = await query.ToListAsync();

            var data = employees.Select(e => new EmployeeResponseDto
            {
                Id = e.Id,
                FirstName = e.FirstName,
                LastName = e.LastName,
                Email = e.Email,
                Phone = e.Phone,
                Department = e.Department,
                Designation = e.Designation,
                Salary = e.Salary,
                JoinDate = e.JoinDate,
                Status = e.Status,
                CreatedAt = e.CreatedAt
            }).ToList();

            // 6. RETURN RESULT
            var totalPages = (int)Math.Ceiling((double)totalCount / parameters.PageSize);

            return new PagedResult<EmployeeResponseDto>
            {
                Data = data,
                TotalCount = totalCount,
                Page = parameters.Page,
                PageSize = parameters.PageSize,
                TotalPages = totalPages,
                HasNextPage = parameters.Page < totalPages,
                HasPreviousPage = parameters.Page > 1
            };
        }
    }
}