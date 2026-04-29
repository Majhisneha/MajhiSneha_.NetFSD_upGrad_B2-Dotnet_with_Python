import { storageService } from './storageService.js';

function getAll() {
    return storageService.getAll();
}

function getById(id) {
    return storageService.getById(id);
}

function add(data) {
    return storageService.add(data);
}

function update(id, data) {
    return storageService.update(id, data);
}

function remove(id) {
    return storageService.remove(id);
}
function checkEmailExists(email, excludeId = null) {
    const employees = storageService.getAll();
    return employees.some(e => e.email.toLowerCase() === email.toLowerCase() && e.id !== excludeId);
}

function search(query) {
    const employees = storageService.getAll();
    if (!query) return employees;
    const lowerQuery = query.toLowerCase();
    return employees.filter(e => 
        `${e.firstName} ${e.lastName}`.toLowerCase().includes(lowerQuery) ||
        e.email.toLowerCase().includes(lowerQuery)
    );
}

function applyFilters(searchQuery, dept, status) {
    let result = storageService.getAll();

    // Search
    if (searchQuery) {
        const lowerQuery = searchQuery.toLowerCase();
        result = result.filter(e => 
            `${e.firstName} ${e.lastName}`.toLowerCase().includes(lowerQuery) ||
            e.email.toLowerCase().includes(lowerQuery)
        );
    }

    // Department
    if (dept && dept !== 'All') {
        result = result.filter(e => e.department === dept);
    }

    // Status
    if (status && status !== 'All') {
        result = result.filter(e => e.status === status);
    }

    return result;
}

function sort(employees, field, direction) {
    const sorted = [...employees];
    
    sorted.sort((a, b) => {
        let valA, valB;

        if (field === 'name') {
            valA = a.lastName.toLowerCase();
            valB = b.lastName.toLowerCase();
        } else if (field === 'salary') {
            valA = a.salary;
            valB = b.salary;
        } else if (field === 'joinDate') {
            valA = new Date(a.joinDate);
            valB = new Date(b.joinDate);
        } else {
            return 0;
        }

        if (valA < valB) return direction === 'asc' ? -1 : 1;
        if (valA > valB) return direction === 'asc' ? 1 : -1;
        return 0;
    });

    return sorted;
}

export const employeeService = {
    getAll,
    getById,
    add,
    update,
    remove,
    checkEmailExists,
    search,
    applyFilters,
    sort
};