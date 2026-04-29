using EMS.API.DTOs;
using EMS.API.Models;
using EMS.API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EMS.API.Controllers
{
    [ApiController]
    [Route("api/employees")]
    [Authorize]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeRepository _repo;
        private readonly EmployeeService _service;
       

        public EmployeesController(IEmployeeRepository repo, EmployeeService service)
        {
            _repo = repo;
            _service = service;
        }

       

        [HttpGet]
        public async Task<IActionResult> GetAll(
            string? Search,
            string? Department,
            string? Status,
            int Page = 1,
            int PageSize = 10)
        {
            var queryParams = new EmployeeQueryParams
            {
                Search = Search,
                Department = Department,
                Status = Status,
                Page = Page,
                PageSize = PageSize
            };

            var result = await _service.GetAll(queryParams);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var emp = await _repo.GetByIdAsync(id);
            if (emp == null)
                return NotFound();

            var response = new EmployeeResponseDto
            {
                Id = emp.Id,
                FirstName = emp.FirstName,
                LastName = emp.LastName,
                Email = emp.Email,
                Phone = emp.Phone,
                Department = emp.Department,
                Designation = emp.Designation,
                Salary = emp.Salary,
                JoinDate = emp.JoinDate,
                Status = emp.Status,
                CreatedAt = emp.CreatedAt
            };

            return Ok(response);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<EmployeeResponseDto>> CreateEmployee(EmployeeRequestDto request)
        {
            var employee = new Employee
            {
                FirstName = request.FirstName,
                LastName = request.LastName,
                Email = request.Email,
                Phone = request.Phone,
                JoinDate = request.JoinDate,
                Department = request.Department,
                Designation = request.Designation,
                Salary = request.Salary,
                Status = request.Status,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            await _repo.AddAsync(employee);
            await _repo.Save();

            return CreatedAtAction(nameof(Get), new { id = employee.Id }, new { employee.Id, employee.Email });
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] EmployeeRequestDto dto)
        {
            var emp = await _repo.GetByIdAsync(id);
            if (emp == null)
                return NotFound();

            emp.FirstName = dto.FirstName;
            emp.LastName = dto.LastName;
            emp.Email = dto.Email;
            emp.Phone = dto.Phone;
            emp.JoinDate = dto.JoinDate;
            emp.Department = dto.Department;
            emp.Designation = dto.Designation;
            emp.Salary = dto.Salary;
            emp.Status = dto.Status;
            emp.UpdatedAt = DateTime.UtcNow;

            _repo.Update(emp);
            await _repo.Save();

            return Ok(emp);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var emp = await _repo.GetByIdAsync(id);
            if (emp == null)
                return NotFound();

            _repo.Delete(emp);
            await _repo.Save();

            return Ok("Deleted successfully");
        }

        [HttpGet("dashboard")]
        public async Task<IActionResult> Dashboard()
        {
            var query = _repo.Query();

            var total = await System.Threading.Tasks.Task.Run(() => query.Count());
            var active = await System.Threading.Tasks.Task.Run(() => query.Count(e => e.Status == "Active"));
            var inactive = await System.Threading.Tasks.Task.Run(() => query.Count(e => e.Status == "Inactive"));

            var breakdown = query
                .GroupBy(e => e.Department)
                .Select(g => new { department = g.Key, count = g.Count() })
                .OrderBy(g => g.department)
                .ToList();

            var totalDepartments = breakdown.Count;

            var recent = query
                .OrderByDescending(e => e.CreatedAt)
                .ThenByDescending(e => e.Id)
                .Take(5)
                .Select(e => new { e.Id, e.FirstName, e.LastName, e.Designation, e.Department, e.CreatedAt })
                .ToList();

            var result = new
            {
                totalEmployees = total,
                activeCount = active,
                inactiveCount = inactive,
                totalDepartments = totalDepartments,
                departmentBreakdown = breakdown,
                recentEmployees = recent
            };

            return Ok(result);
        }

        
    }
}