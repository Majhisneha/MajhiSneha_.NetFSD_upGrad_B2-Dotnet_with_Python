import { dashboardService } from './dashboardService.js';
import { employeeService } from './employeeService.js';

const $container = {}; 

function init() {
    $container.summaryCards = $('#summary-cards');
    $container.deptBreakdown = $('#dept-breakdown');
    $container.recentEmployees = $('#recent-employees');
    $container.tableBody = $('#employee-table-body');
    $container.viewBody = $('#view-employee-body');
    $container.deleteName = $('#delete-emp-name');
    $container.modalTitle = $('#employeeModalTitle');
    $container.modalSaveBtn = $('#save-employee-btn');
    $container.filterDept = $('#filter-department');
    $container.showingCount = $('#showing-count');
    $container.totalCount = $('#total-count');
}

function renderDashboard() {
    renderDashboardCards(dashboardService.getSummary());
    renderDepartmentBreakdown(dashboardService.getDepartmentBreakdown());
    renderRecentEmployees(dashboardService.getRecentEmployees(5));
}

function renderDashboardCards(summary) {
    const cards = [
        { label: 'Total Employees', value: summary.total, icon: 'bi-people-fill', color: 'primary', soft: 'bg-light-blue' },
        { label: 'Active Employees', value: summary.active, icon: 'bi-person-check-fill', color: 'success', soft: 'bg-light-green' },
        { label: 'Inactive Employees', value: summary.inactive, icon: 'bi-person-x-fill', color: 'danger', soft: 'bg-light-red' },
        { label: 'Total Departments', value: summary.departments, icon: 'bi-building', color: 'warning', soft: 'bg-light-orange' }
    ];

    let html = '';
    cards.forEach(c => {
        html += `
            <div class="col-12 col-md-6 col-lg-3 mb-4">
                <div class="card stat-card ${c.colorClass || ''} h-100 shadow-sm">
                    <div class="card-body d-flex justify-content-between align-items-center">
                        <div>
                            <p class="stat-label mb-1 text-uppercase text-muted small">${c.label}</p>
                            <h3 class="stat-value mb-0 fw-bold">${c.value}</h3>
                        </div>
                        <div class="stat-icon ${c.soft}">
                            <i class="bi ${c.icon}"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    $container.summaryCards.html(html);
}

function renderDepartmentBreakdown(data) {
    const employees = employeeService.getAll();
    const totalEmployees = employees.length;

    let html = `
    <table class="table table-borderless mb-0">
        <thead class="border-bottom">
            <tr class="text-muted small">
                <th class="ps-0 fw-bold">Department</th>
                <th class="fw-bold">Count</th>
                <th class="fw-bold" style="width: 40%">Distribution</th>
                <th class="pe-0 fw-bold text-end">%</th>
            </tr>
        </thead>
        <tbody>
    `;

    for (const [dept, count] of Object.entries(data)) {
        const percentage = totalEmployees > 0 ? ((count / totalEmployees) * 100).toFixed(0) : 0;
        const pillClass = getDeptPillClass(dept);
        const progressClass = getDeptProgressClass(dept);

        html += `
            <tr>
                <td class="ps-0 align-middle"><span class="dept-pill ${pillClass}">${dept}</span></td>
                <td class="fw-bold align-middle">${count}</td>
                <td class="align-middle">
                    <div class="progress" style="height: 8px;">
                        <div class="progress-bar ${progressClass}" style="width: ${percentage}%"></div>
                    </div>
                </td>
                <td class="pe-0 text-end text-muted small align-middle">${percentage}%</td>
            </tr>
        `;
    }
    html += '</tbody></table>';
    $container.deptBreakdown.html(html);
}

function renderRecentEmployees(employees) {
    if (employees.length === 0) {
        $container.recentEmployees.html('<p class="text-muted text-center py-4">No employees found.</p>');
        return;
    }

    let html = '<div class="list-group list-group-flush">';
    employees.forEach(e => {
        const initials = `${e.firstName.charAt(0)}${e.lastName.charAt(0)}`;
        const statusClass = e.status === 'Active' ? 'status-active' : 'status-inactive';
        const deptClass = getDeptPillClass(e.department);
        const avatarColor = getAvatarColor(e.id);

        html += `
            <div class="list-group-item px-0 py-3 border-0 border-bottom d-flex align-items-center">
                <div class="avatar-circle me-3" style="background-color: ${avatarColor}">${initials}</div>
                <div class="flex-grow-1">
                    <div class="fw-bold text-dark">${e.firstName} ${e.lastName}</div>
                    <div class="text-muted small">${e.designation}</div>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <span class="dept-pill ${deptClass}">${e.department}</span>
                    <span class="status-badge ${statusClass}">${e.status}</span>
                </div>
            </div>
        `;
    });
    html += '</div>';
    
    $container.recentEmployees.html(html);
}

function renderEmployeeTable(employees) {
    if ($container.tableBody.length === 0) return;

    const allEmployees = employeeService.getAll();
    $container.totalCount.text(allEmployees.length);
    $container.showingCount.text(employees.length);

    if (!employees || employees.length === 0) {
        $container.tableBody.html('<tr><td colspan="9" class="text-center text-muted py-5">No employees found.</td></tr>');
        return;
    }

    let html = '';
    employees.forEach((e) => {
        const statusClass = e.status === 'Active' ? 'status-active' : 'status-inactive';
        const deptClass = getDeptPillClass(e.department);
        const avatarColor = getAvatarColor(e.id);
        const initials = `${e.firstName.charAt(0)}${e.lastName.charAt(0)}`;
        const salaryFormatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(e.salary);

        html += `
            <tr>
                <td class="ps-4 text-muted">#${e.id}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <div class="avatar-circle me-3" style="background-color: ${avatarColor}; width: 36px; height: 36px; font-size: 0.8rem;">${initials}</div>
                        <div class="fw-semibold text-dark">${e.firstName} ${e.lastName}</div>
                    </div>
                </td>
                <td>${e.email}</td>
                <td><span class="dept-pill ${deptClass}">${e.department}</span></td>
                <td>${e.designation}</td>
                <td class="fw-semibold text-dark">${salaryFormatted}</td>
                <td>${e.joinDate}</td>
                <td><span class="status-badge ${statusClass}">${e.status}</span></td>
                <td class="pe-4">
                    <button class="btn btn-sm btn-light text-info me-1" data-id="${e.id}" id="btn-view"><i class="bi bi-eye"></i></button>
                    <button class="btn btn-sm btn-light text-warning me-1" data-id="${e.id}" id="btn-edit"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-light text-danger" data-id="${e.id}" id="btn-delete"><i class="bi bi-trash"></i></button>
                </td>
            </tr>
        `;
    });
    $container.tableBody.html(html);
}

function getDeptPillClass(dept) {
    const map = {
        'Engineering': 'dept-engineering',
        'Marketing': 'dept-marketing',
        'HR': 'dept-hr',
        'Finance': 'dept-finance',
        'Operations': 'dept-operations'
    };
    return map[dept] || 'dept-default';
}

function getDeptProgressClass(dept) {
    const map = {
        'Engineering': 'bg-primary',
        'Marketing': 'bg-warning',
        'HR': 'bg-info',
        'Finance': 'bg-success',
        'Operations': 'bg-secondary'
    };
    return map[dept] || 'bg-secondary';
}

function getAvatarColor(id) {
    const colors = ['#6366f1', '#ec4899', '#14b8a6', '#f59e0b', '#8b5cf6', '#10b981'];
    return colors[id % colors.length];
}

function populateForm(employee) {
    $('#emp-id').val(employee.id);
    $('#emp-firstName').val(employee.firstName);
    $('#emp-lastName').val(employee.lastName);
    $('#emp-email').val(employee.email);
    $('#emp-phone').val(employee.phone);
    $('#emp-department').val(employee.department);
    $('#emp-designation').val(employee.designation);
    $('#emp-salary').val(employee.salary);
    $('#emp-joinDate').val(employee.joinDate);
    $('#emp-status').val(employee.status);
    
    $container.modalTitle.text('Edit Employee');
    $container.modalSaveBtn.text('Update Employee');
}

function clearForm() {
    $('#employee-form')[0].reset();
    $('#emp-id').val('');
    $container.modalTitle.text('Add Employee');
    $container.modalSaveBtn.text('Save Employee');
    clearInlineErrors();
}

function showInlineErrors(errors) {
    clearInlineErrors();
    for (const [field, message] of Object.entries(errors)) {
        $(`#emp-${field}-error`).text(message);
    }
}

function clearInlineErrors() {
    $('#employee-form').find('.text-danger').text('');
}

function populateViewModal(employee) {
    const salaryFormatted = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(employee.salary);
    const initials = `${employee.firstName.charAt(0)}${employee.lastName.charAt(0)}`;
    const avatarColor = getAvatarColor(employee.id);
    const statusClass = employee.status === 'Active' ? 'status-active' : 'status-inactive';

    const html = `
        <div class="text-center mb-4">
            <div class="avatar-circle mx-auto mb-3" style="width: 60px; height: 60px; font-size: 1.5rem; background-color: ${avatarColor}">${initials}</div>
            <h5 class="fw-bold">${employee.firstName} ${employee.lastName}</h5>
            <p class="text-muted mb-0">${employee.department}</p>
        </div>
        <div class="text-start">
            <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Email</span>
                <span class="fw-bold">${employee.email}</span>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Phone</span>
                <span class="fw-bold">${employee.phone}</span>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Designation</span>
                <span class="fw-bold">${employee.designation}</span>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Salary</span>
                <span class="fw-bold">${salaryFormatted}</span>
            </div>
            <div class="d-flex justify-content-between py-2 border-bottom">
                <span class="text-muted">Join Date</span>
                <span class="fw-bold">${employee.joinDate}</span>
            </div>
            <div class="d-flex justify-content-between py-2">
                <span class="text-muted">Status</span>
                <span class="status-badge ${statusClass}">${employee.status}</span>
            </div>
        </div>
    `;
    $container.viewBody.html(html);
}

function setDeleteName(name) {
    $container.deleteName.text(name);
}

function populateDepartmentFilter() {
    const employees = employeeService.getAll();
    const depts = [...new Set(employees.map(e => e.department))];
    let html = '<option value="All">All Departments</option>';
    depts.forEach(d => {
        html += `<option value="${d}">${d}</option>`;
    });
    $container.filterDept.html(html);
}

export const uiService = {
    init,
    renderDashboard,
    renderEmployeeTable,
    populateForm,
    clearForm,
    showInlineErrors,
    clearInlineErrors,
    populateViewModal,
    setDeleteName,
    populateDepartmentFilter
};