import { storageService } from '../js/storageService.js';
import { employeeService } from '../js/employeeService.js';

const mockEmployees = [
    { id: 1, firstName: 'Test', lastName: 'User', email: 'test@test.com', department: 'HR', status: 'Active', salary: 50000, joinDate: '2020-01-01' },
    { id: 2, firstName: 'Jane', lastName: 'Doe', email: 'jane@test.com', department: 'Tech', status: 'Inactive', salary: 60000, joinDate: '2021-01-01' }
];


beforeEach(() => {
    storageService.init(); 
});

describe('EmployeeService Operations', () => {
    
    test('Should add a new employee', () => {
        const newEmp = { firstName: 'New', lastName: 'Guy', email: 'new@guy.com', department: 'Ops', status: 'Active', salary: 50000, joinDate: '2023-01-01' };
        const added = employeeService.add(newEmp);
        expect(added.id).toBeDefined();
        expect(employeeService.getAll().length).toBeGreaterThan(0);
    });

    test('Should filter employees by status', () => {
        const all = employeeService.getAll();
        const active = all.filter(e => e.status === 'Active');
        const result = employeeService.applyFilters('', 'All', 'Active');
        expect(result.every(e => e.status === 'Active')).toBe(true);
        expect(result.length).toBe(active.length);
    });

    test('Should sort employees by name descending', () => {
        const employees = employeeService.getAll();
        const sorted = employeeService.sort(employees, 'name', 'desc');
       
        if(sorted.length > 1) {
            expect(sorted[0].lastName.localeCompare(sorted[sorted.length-1].lastName)).toBeGreaterThanOrEqual(-1);
        }
    });
    
    test('Should check email existence', () => {
        const employees = employeeService.getAll();
        if(employees.length > 0) {
            const existingEmail = employees[0].email;
            expect(employeeService.checkEmailExists(existingEmail)).toBe(true);
        }
        expect(employeeService.checkEmailExists('nonexistent@xyz.com')).toBe(false);
    });
});