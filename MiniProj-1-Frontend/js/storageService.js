import { initialEmployees, initialAdmins } from './data.js';

let employees = [];
let admins = [];
let idCounter = 1; 
function init() {
    employees = JSON.parse(JSON.stringify(initialEmployees)); 
    admins = JSON.parse(JSON.stringify(initialAdmins)); 
    
    if (employees.length > 0) {
        idCounter = Math.max(...employees.map(e => e.id)) + 1;
    } else {
        idCounter = 1;
    }
}

// --- Employee Storage Operations ---

function getAll() {
    return [...employees]; 
}

function getById(id) {
    return employees.find(e => e.id === id);
}

function add(employee) {
    employee.id = idCounter++; 
    employees.push(employee);
    return employee;
}

function update(id, updatedData) {
    const index = employees.findIndex(e => e.id === id);
    if (index !== -1) {
        employees[index] = { ...employees[index], ...updatedData };
        return employees[index];
    }
    return null;
}

function remove(id) {
    const index = employees.findIndex(e => e.id === id);
    if (index !== -1) {
        employees.splice(index, 1);
        return true;
    }
    return false;
}

function getNextId() {
    return idCounter;
}

function getAdmins() {
    return [...admins];
}

function addAdmin(admin) {
    admins.push(admin);
}

function findAdmin(username) {
    return admins.find(a => a.username === username);
}

export const storageService = {
    init,
    getAll,
    getById,
    add,
    update,
    remove,
    nextId: getNextId, 
    getAdmins,
    addAdmin,
    findAdmin
};