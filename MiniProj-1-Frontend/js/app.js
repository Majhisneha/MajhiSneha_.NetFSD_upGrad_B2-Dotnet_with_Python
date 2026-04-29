import { storageService } from './storageService.js';
import { authService } from './authService.js';
import { employeeService } from './employeeService.js';
import { validationService } from './validationService.js';
import { dashboardService } from './dashboardService.js';
import { uiService } from './uiService.js';

 $(document).ready(function() {
    storageService.init();
    uiService.init();
    if (authService.isLoggedIn()) {
        showApp();
    } else {
        showLogin();
    }

    setupEventListeners();
});
function showLogin() {
    $('#login-view').removeClass('d-none');
    $('#signup-view').addClass('d-none');
    $('#app-view').addClass('d-none');
}

function showSignup() {
    $('#login-view').addClass('d-none');
    $('#signup-view').removeClass('d-none');
    $('#app-view').addClass('d-none');
}

function showApp() {
    $('#login-view').addClass('d-none');
    $('#signup-view').addClass('d-none');
    $('#app-view').removeClass('d-none');
    loadDashboard();
    uiService.populateDepartmentFilter();
    loadEmployeeList(); 
}

function loadDashboard() {
    uiService.renderDashboard();
}

function loadEmployeeList() {
    const search = $('#search-input').val();
    const dept = $('#filter-department').val();
    const status = $('input[name="status-btn"]:checked').val();
    const [sortField, sortDir] = $('#sort-select').val().split('-');

    let filtered = employeeService.applyFilters(search, dept, status);
    let sorted = employeeService.sort(filtered, sortField, sortDir);
    
    uiService.renderEmployeeTable(sorted);
}
function setupEventListeners() {
    $('#goto-signup').click(showSignup);
    $('#goto-login').click(showLogin);

    // Login
    $('#login-form').submit(function(e) {
        e.preventDefault();
        const username = $('#login-username').val();
        const password = $('#login-password').val();
        
        const validation = validationService.validateAuthForm({ username, password }, 'login');
        if (!validation.isValid) {
            handleAuthErrors(validation.errors);
            return;
        }

        if (authService.login(username, password)) {
            showToast('Login successful!', 'success');
            showApp();
        } else {
            showToast('Invalid username or password.', 'danger');
        }
    });

    // Signup
    $('#signup-form').submit(function(e) {
        e.preventDefault();
        const username = $('#signup-username').val();
        const password = $('#signup-password').val();
        const confirmPassword = $('#signup-confirm-password').val();

        const validation = validationService.validateAuthForm({ username, password, confirmPassword }, 'signup');
        if (!validation.isValid) {
            handleAuthErrors(validation.errors);
            return;
        }

        const result = authService.signup(username, password);
        if (result.success) {
            showToast('Signup successful! Please login.', 'success');
            showLogin();
        } else {
            showToast(result.message, 'danger');
        }
    });

    // Logout
    $('#nav-logout').click(function() {
        authService.logout();
        showToast('Logged out successfully.', 'info');
        showLogin();
       
        $('#login-form')[0].reset();
        $('#signup-form')[0].reset();
    });
    $('#nav-dashboard').click(function(e) {
        e.preventDefault();
        $('#dashboard-section').removeClass('d-none');
        $('#employee-list-section').addClass('d-none');
        $('#nav-dashboard').addClass('active');
        $('#nav-employees').removeClass('active');
        loadDashboard();
    });

    $('#nav-employees').click(function(e) {
        e.preventDefault();
        $('#dashboard-section').addClass('d-none');
        $('#employee-list-section').removeClass('d-none');
        $('#nav-dashboard').removeClass('active');
        $('#nav-employees').addClass('active');
        loadEmployeeList();
    });

    // Search, Filter, Sort
    $('#search-input').on('input', loadEmployeeList);
    $('#filter-department').change(loadEmployeeList);
    $('input[name="status-btn"]').change(loadEmployeeList);
    $('#sort-select').change(loadEmployeeList);

    // Add Employee Button
    $('#nav-add-employee').click(function() {
        uiService.clearForm();
        $('#employeeModal').modal('show');
    });

    // Save Employee (Add/Edit)
    $('#save-employee-btn').click(function() {
        const id = $('#emp-id').val();
        const formData = {
            firstName: $('#emp-firstName').val(),
            lastName: $('#emp-lastName').val(),
            email: $('#emp-email').val(),
            phone: $('#emp-phone').val(),
            department: $('#emp-department').val(),
            designation: $('#emp-designation').val(),
            salary: $('#emp-salary').val(),
            joinDate: $('#emp-joinDate').val(),
            status: $('#emp-status').val()
        };

        const validation = validationService.validateEmployeeForm(formData, id ? parseInt(id) : null);
        if (!validation.isValid) {
            uiService.showInlineErrors(validation.errors);
            return;
        }

        if (id) {
            // Update
            employeeService.update(parseInt(id), formData);
            showToast('Employee updated successfully.', 'success');
        } else {
            // Create
            employeeService.add(formData);
            showToast('Employee added successfully.', 'success');
        }

        $('#employeeModal').modal('hide');
        uiService.renderDashboard();
        uiService.populateDepartmentFilter(); 
        loadEmployeeList(); 
    });
    $('#employee-table-body').on('click', '#btn-view', function() {
        const id = $(this).data('id');
        const emp = employeeService.getById(id);
        if (emp) {
            uiService.populateViewModal(emp);
            $('#viewEmployeeModal').modal('show');
        }
    });

    $('#employee-table-body').on('click', '#btn-edit', function() {
        const id = $(this).data('id');
        const emp = employeeService.getById(id);
        if (emp) {
            uiService.clearForm();
            uiService.populateForm(emp);
            $('#employeeModal').modal('show');
        }
    });

    let deleteTargetId = null;
    $('#employee-table-body').on('click', '#btn-delete', function() {
        deleteTargetId = $(this).data('id');
        const emp = employeeService.getById(deleteTargetId);
        if (emp) {
            uiService.setDeleteName(`${emp.firstName} ${emp.lastName}`);
            $('#deleteConfirmModal').modal('show');
        }
    });

    $('#confirm-delete-btn').click(function() {
        if (deleteTargetId) {
            employeeService.remove(deleteTargetId);
            showToast('Employee deleted.', 'warning');
            $('#deleteConfirmModal').modal('hide');
            uiService.renderDashboard();
            uiService.populateDepartmentFilter();
            loadEmployeeList();
            deleteTargetId = null;
        }
    });
}
function handleAuthErrors(errors) {
    $('#login-username-error').text(errors.username || '');
    $('#login-password-error').text(errors.password || '');
    $('#signup-username-error').text(errors.username || '');
    $('#signup-password-error').text(errors.password || '');
    $('#signup-confirm-password-error').text(errors.confirmPassword || '');
}

function showToast(message, type = 'primary') {
    const toast = $('#app-toast');
    toast.removeClass('bg-primary bg-success bg-danger bg-warning bg-info');
    toast.addClass(`bg-${type} text-white`);
    $('#toast-body').text(message);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
}