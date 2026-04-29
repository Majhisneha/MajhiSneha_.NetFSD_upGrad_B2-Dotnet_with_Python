$(document).ready(function () {

    // --- STATE (Server-driven only) ---
    const _state = {
        searchTerm: '',
        department: '',
        status: '',
        sortBy: 'name',
        sortDir: 'asc',
        page: 1,
        pageSize: CONFIG.PAGE_SIZE,
        editingId: null
    };

    // --- VIEW SWITCH ---
    function switchView(viewName) {
        if (viewName === 'dashboard') {
            $('#dashboardView').removeClass('d-none');
            $('#employeeView').addClass('d-none');
        } else {
            $('#dashboardView').addClass('d-none');
            $('#employeeView').removeClass('d-none');
            loadEmployees();
        }
    }

    // --- DASHBOARD (single API call) ---
    async function loadDashboard() {
        try {
            const data = await StorageService.getDashboard();
            UiService.updateDashboard(data);
        } catch (err) {
            console.error("Dashboard Error", err);
        }
    }

    // --- EMPLOYEES (server filtering + pagination) ---
    async function loadEmployees() {
        try {
            const response = await StorageService.getAll(_state);

            UiService.renderEmployeeTable(
                response.data,
                AuthService.getRole()
            );

            UiService.renderPagination({
                totalCount: response.totalCount,
                page: response.page,
                pageSize: response.pageSize,
                totalPages: response.totalPages,
                hasPreviousPage: response.hasPreviousPage,
                hasNextPage: response.hasNextPage
            });

        } catch (err) {
            console.error("Employee Load Error", err);
        }
    }

    function refreshAll() {
        loadDashboard();
        loadEmployees();
    }

    // --- LOGIN ---
    $('#loginForm').on('submit', async function (e) {
        e.preventDefault();

        const result = await AuthService.login(
            $('#loginUsername').val(),
            $('#loginPassword').val()
        );

        if (result.success) {
            $('#authContainer').addClass('d-none');
            $('#appContainer').removeClass('d-none');

            UiService.applyRoleUI(
                AuthService.getRole(),
                AuthService.getUsername()
            );

            refreshAll();
        } else {
            alert(result.message);
        }
    });

    // --- REGISTER ---
    $('#signupForm').on('submit', async function (e) {
        e.preventDefault();

        const password = $('#signupPassword').val();

        if (password !== $('#signupConfirm').val()) {
            alert("Passwords do not match");
            return;
        }

        const result = await AuthService.register(
            $('#signupUsername').val(),
            password
        );

        if (result.success) {
            alert("Registration successful");
            $('#showLogin').click();
        } else {
            alert(result.message);
        }
    });

    // --- LOGOUT ---
    $('#logoutBtn').click(() => {
        AuthService.logout();
        $('#appContainer').addClass('d-none');
        $('#authContainer').removeClass('d-none');
    });

    // --- NAVIGATION ---
    $('#navDashboard').click(e => {
        e.preventDefault();
        switchView('dashboard');
    });

    $('#navEmployees').click(e => {
        e.preventDefault();
        switchView('employees');
    });

    // --- SEARCH (debounced, server-side) ---
    let debounce;
    $('#searchInput').on('input', function () {
        clearTimeout(debounce);
        debounce = setTimeout(() => {
            _state.searchTerm = $(this).val();
            _state.page = 1;
            loadEmployees();
        }, CONFIG.DEBOUNCE_DELAY);
    });

    // --- FILTERS ---
    $('#departmentFilter').on('change', function () {
        _state.department = $(this).val();
        _state.page = 1;
        loadEmployees();
    });

    $('input[name="statusFilter"]').on('change', function () {
        _state.status = $(this).val();
        _state.page = 1;
        loadEmployees();
    });

    // --- SORT (server-side) ---
    $('.sort-trigger').click(function () {

        const field = $(this).data('sort-field');

        if (_state.sortBy === field) {
            _state.sortDir = _state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
            _state.sortBy = field;
            _state.sortDir = 'asc';
        }

        loadEmployees();
    });

    // --- PAGINATION ---
    $(document).on('click', '.page-link', function (e) {
        e.preventDefault();

        const page = $(this).data('page');
        if (page) {
            _state.page = page;
            loadEmployees();
        }
    });

    // --- ADD EMPLOYEE ---
    $('#addEmployeeBtn, #addEmployeeBtnTop').click(function () {
        _state.editingId = null;
        $('#employeeForm')[0].reset();
        $('#employeeModal').modal('show');
    });

    // --- EDIT EMPLOYEE ---
    $(document).on('click', '.btn-edit', async function () {

        const id = $(this).data('id');
        const emp = await StorageService.getById(id);

        _state.editingId = id;

        $('#employeeFirstName').val(emp.firstName);
        $('#employeeLastName').val(emp.lastName);
        $('#employeeEmail').val(emp.email);
        $('#employeePhone').val(emp.phone);
        $('#employeeDepartment').val(emp.department);
        $('#employeeDesignation').val(emp.designation);
        $('#employeeSalary').val(emp.salary);
        $('#employeeJoinDate').val(emp.joinDate.split('T')[0]);
        $('#employeeStatus').val(emp.status);

        $('#employeeModal').modal('show');
    });

    // --- DELETE EMPLOYEE ---
    $(document).on('click', '.btn-delete', async function () {
        const id = $(this).data('id');

        try {
            await StorageService.remove(id);
            refreshAll();
        } catch (err) {
            console.error(err);
        }
    });

    // --- SUBMIT FORM (CREATE / UPDATE) ---
    $('#employeeForm').on('submit', async function (e) {
        e.preventDefault();

        const form = this;

        const data = {
            firstName: $('#employeeFirstName').val(),
            lastName: $('#employeeLastName').val(),
            email: $('#employeeEmail').val(),
            phone: $('#employeePhone').val(),
            department: $('#employeeDepartment').val(),
            designation: $('#employeeDesignation').val(),
            salary: Number($('#employeeSalary').val()),
            joinDate: $('#employeeJoinDate').val(),
            status: $('#employeeStatus').val()
        };

        if (!ValidationService.validateEmployeeForm(form)) return;

        try {
            if (_state.editingId) {
                await StorageService.update(_state.editingId, data);
            } else {
                await StorageService.add(data);
            }

            $('#employeeModal').modal('hide');
            refreshAll();

        } catch (err) {
            ValidationService.mapServerErrors(err);
            form.classList.add('was-validated');
        }
    });

    // --- INIT ---
    if (AuthService.isAuthenticated()) {
        $('#authContainer').addClass('d-none');
        $('#appContainer').removeClass('d-none');

        UiService.applyRoleUI(
            AuthService.getRole(),
            AuthService.getUsername()
        );

        refreshAll();
    }
});