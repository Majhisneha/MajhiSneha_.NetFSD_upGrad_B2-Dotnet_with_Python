const DashboardService = (function () {

    const fetchSummary = async () => {
        return await StorageService.getDashboard();
    };

    return {
        fetchSummary
    };

})();