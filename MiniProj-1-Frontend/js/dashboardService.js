import { employeeService } from './employeeService.js';

function getSummary() {
    const employees = employeeService.getAll();
    const total = employees.length;
    const active = employees.filter(e => e.status === 'Active').length;
    const inactive = total - active;
    
    const depts = new Set(employees.map(e => e.department));
    
    return {
        total,
        active,
        inactive,
        departments: depts.size
    };
}

function getDepartmentBreakdown() {
    const employees = employeeService.getAll();
    const breakdown = {};
    
    employees.forEach(e => {
        if (!breakdown[e.department]) {
            breakdown[e.department] = 0;
        }
        breakdown[e.department]++;
    });
    
    return breakdown;
}

function getRecentEmployees(n = 5) {
    const employees = employeeService.getAll();
    return employees.sort((a, b) => b.id - a.id).slice(0, n);
}

export const dashboardService = {
    getSummary,
    getDepartmentBreakdown,
    getRecentEmployees
};