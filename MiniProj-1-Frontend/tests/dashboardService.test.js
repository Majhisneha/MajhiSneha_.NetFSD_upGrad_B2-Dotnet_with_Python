import { dashboardService } from '../js/dashboardService.js';
import { storageService } from '../js/storageService.js';
import { employeeService } from '../js/employeeService.js';

beforeEach(() => {
    storageService.init();
});

describe('DashboardService', () => {
    test('Should calculate correct summary counts', () => {
        const employees = employeeService.getAll();
        const summary = dashboardService.getSummary();
        
        const manualTotal = employees.length;
        const manualActive = employees.filter(e => e.status === 'Active').length;
        
        expect(summary.total).toBe(manualTotal);
        expect(summary.active).toBe(manualActive);
        expect(summary.inactive).toBe(manualTotal - manualActive);
    });

    test('Should return department breakdown object', () => {
        const breakdown = dashboardService.getDepartmentBreakdown();
        const employees = employeeService.getAll();
       
        const engineeringCount = employees.filter(e => e.department === 'Engineering').length;
        expect(breakdown['Engineering']).toBe(engineeringCount);
    });

    test('Should get recent employees', () => {
        const recent = dashboardService.getRecentEmployees(5);
        expect(recent.length).toBeLessThanOrEqual(5);
     
        if(recent.length > 1) {
            expect(recent[0].id).toBeGreaterThan(recent[1].id);
        }
    });
});