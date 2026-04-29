using EMS.API.Models;
using Microsoft.EntityFrameworkCore;

namespace EMS.API.Services
{
    public interface IEmployeeRepository
    {
        IQueryable<Employee> Query();

        // Matches Problem Statement: Async methods
        Task<Employee?> GetByIdAsync(int id);
        Task AddAsync(Employee employee);

        // Matches Problem Statement: Sync methods (EF state tracking)
        void Update(Employee employee);
        void Delete(Employee employee);

        Task<int> Save();
    }
}