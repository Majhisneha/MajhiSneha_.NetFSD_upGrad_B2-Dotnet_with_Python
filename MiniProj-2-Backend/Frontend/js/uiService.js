const UiService = (function () {
    
    const renderEmployeeTable = function (employees, isAdmin) {
        const tbody = $('#employeeTableBody');
        tbody.empty();

        if (!employees || employees.length === 0) {
            tbody.append('<tr><td colspan="9" class="text-center text-secondary py-4">No employees found</td></tr>');
            return;
        }

        employees.forEach(emp => {
            const statusBadge = emp.status === 'Active' 
                ? '<span class="badge bg-success">Active</span>' 
                : '<span class="badge bg-danger">Inactive</span>';

            const editBtn = isAdmin 
                ? `<button class="btn btn-sm btn-warning btn-edit me-1" data-id="${emp.id}"><i class="bi bi-pencil-square"></i></button>` 
                : '';
            
            const deleteBtn = isAdmin
                ? `<button class="btn btn-sm btn-danger btn-delete" data-id="${emp.id}"><i class="bi bi-trash"></i></button>`
                : '';

            const row = `
                <tr>
                    <td>${emp.id}</td>
                    <td>${emp.firstName} ${emp.lastName}</td>
                    <td>${emp.email}</td>
                    <td>${emp.department}</td>
                    <td>${emp.designation}</td>
                    <td>$${parseFloat(emp.salary).toFixed(2)}</td>
                    <td>${new Date(emp.joinDate).toLocaleDateString()}</td>
                    <td>${statusBadge}</td>
                    <td>
                        <button class="btn btn-sm btn-info text-white btn-view" data-id="${emp.id}"><i class="bi bi-eye"></i></button>
                        ${editBtn}
                        ${deleteBtn}
                    </td>
                </tr>
            `;
            tbody.append(row);
        });
    };

    const renderPagination = function (paginationData) {
        if ($('#paginationContainer').length === 0) {
            $('#employeeView .table-responsive').after('<div id="paginationContainer" class="d-flex justify-content-center mt-3"></div>');
        }

        const container = $('#paginationContainer');
        container.empty();

        if (paginationData.totalPages <= 1) {
            $('#employeeCountText').text(`Showing ${paginationData.totalCount} employees`);
            return;
        }

        const start = (paginationData.page - 1) * paginationData.pageSize + 1;
        const end = Math.min(start + paginationData.pageSize - 1, paginationData.totalCount);
        $('#employeeCountText').text(`Showing ${start}-${end} of ${paginationData.totalCount} employees`);

        let html = `<nav><ul class="pagination">`;

        html += `<li class="page-item ${!paginationData.hasPreviousPage ? 'disabled' : ''}">
                    <a class="page-link" href="#" data-page="${paginationData.page - 1}">Previous</a>
                 </li>`;

        for (let i = 1; i <= paginationData.totalPages; i++) {
            html += `<li class="page-item ${i === paginationData.page ? 'active' : ''}">
                        <a class="page-link" href="#" data-page="${i}">${i}</a>
                     </li>`;
        }

        html += `<li class="page-item ${!paginationData.hasNextPage ? 'disabled' : ''}">
                    <a class="page-link" href="#" data-page="${paginationData.page + 1}">Next</a>
                 </li>`;

        html += `</ul></nav>`;
        container.html(html);
    };

    const applyRoleUI = function (role, username) {
        const isAdmin = role?.toLowerCase() === 'admin';
        const nameDisplay = username ? username.charAt(0).toUpperCase() + username.slice(1) : 'User';

        $('#currentUserBadge').html(`<i class="bi bi-person-circle me-1"></i>${nameDisplay} (${role})`);

        if (isAdmin) {
            $('#addEmployeeBtn').show();
            $('#addEmployeeBtnTop').show();
        } else {
            $('#addEmployeeBtn').hide();
            $('#addEmployeeBtnTop').hide();
        }
    };

    const renderViewModal = function (emp) {
        const html = `
            <div class="row g-3">
                <div class="col-6"><strong>ID:</strong> ${emp.id}</div>
                <div class="col-6"><strong>Status:</strong> ${emp.status}</div>
                <div class="col-6"><strong>First Name:</strong> ${emp.firstName}</div>
                <div class="col-6"><strong>Last Name:</strong> ${emp.lastName}</div>
                <div class="col-12"><strong>Email:</strong> ${emp.email}</div>
                <div class="col-12"><strong>Phone:</strong> ${emp.phone}</div>
                <div class="col-6"><strong>Department:</strong> ${emp.department}</div>
                <div class="col-6"><strong>Designation:</strong> ${emp.designation}</div>
                <div class="col-6"><strong>Salary:</strong> $${parseFloat(emp.salary).toFixed(2)}</div>
                <div class="col-6"><strong>Join Date:</strong> ${new Date(emp.joinDate).toLocaleDateString()}</div>
            </div>
        `;
        $('#viewEmployeeContent').html(html);
    };

    const updateDashboard = function (data) {
        $('#totalEmployees').text(data.totalEmployees);
        $('#activeEmployees').text(data.activeCount);
        $('#inactiveEmployees').text(data.inactiveCount);
        $('#departmentCount').text(data.totalDepartments);

        // Dept Breakdown
        let deptHtml = '<ul class="list-group list-group-flush">';
        if(data.departmentBreakdown && data.departmentBreakdown.length > 0) {
            data.departmentBreakdown.forEach(d => {
                const pct = data.totalEmployees > 0 ? Math.round((d.count / data.totalEmployees) * 100) : 0;
                deptHtml += `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        ${d.department}
                        <span class="badge bg-primary rounded-pill">${d.count} (${pct}%)</span>
                    </li>`;
            });
        } else {
            deptHtml += '<li class="list-group-item">No data available</li>';
        }
        deptHtml += '</ul>';
        $('#departmentBreakdownContainer').html(deptHtml);

        // Recent Employees (Styled to match screenshot)
        let recentHtml = '<ul class="list-group list-group-flush">';
        if(data.recentEmployees && data.recentEmployees.length > 0) {
            data.recentEmployees.forEach(emp => {
                recentHtml += `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div class="d-flex align-items-center">
                            <i class="bi bi-person-circle fs-4 me-3 text-muted"></i>
                            <div>
                                <div class="fw-bold mb-1">${emp.firstName} ${emp.lastName}</div>
                                <small class="text-muted d-block">${emp.designation}</small>
                            </div>
                        </div>
                        <small class="text-muted">${new Date(emp.createdAt).toLocaleDateString()}</small>
                    </li>`;
            });
        } else {
            recentHtml += '<li class="list-group-item">No recent activity</li>';
        }
        recentHtml += '</ul>';
        $('#recentEmployeesContainer').html(recentHtml);
    };

    const showToast = function (message, type = 'success') {
        const bgClass = type === 'success' ? 'text-bg-success' : 'text-bg-danger';
        const toastHtml = `
            <div class="toast align-items-center ${bgClass} border-0 show" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">${message}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>`;
        const container = $('#toastContainer');
        const toast = $(toastHtml);
        container.append(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    return {
        renderEmployeeTable,
        renderPagination,
        applyRoleUI,
        renderViewModal,
        updateDashboard,
        showToast
    };
})();