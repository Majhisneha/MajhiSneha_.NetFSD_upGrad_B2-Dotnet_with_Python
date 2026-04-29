const EmployeeService = (function () {

    const fetchEmployees = (state) => {
        return StorageService.getAll({
            search: state.searchTerm,
            department: state.department,
            status: state.status,
            sortBy: state.sortBy,
            sortDir: state.sortDir,
            page: state.page,
            pageSize: CONFIG.PAGE_SIZE
        });
    };

    const getEmployeeById = (id) => StorageService.getById(id);
    const createEmployee = (data) => StorageService.add(data);
    const updateEmployee = (id, data) => StorageService.update(id, data);
    const deleteEmployee = (id) => StorageService.remove(id);

    return {
        fetchEmployees,
        getEmployeeById,
        createEmployee,
        updateEmployee,
        deleteEmployee
    };

})();