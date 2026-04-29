const StorageService = (function () {

    const API = CONFIG.API_BASE_URL;

    function headers(auth = true) {
        const h = { "Content-Type": "application/json" };

        if (auth) {
            const token = AuthService.getToken();
            if (token) {
                h["Authorization"] = `Bearer ${token}`;
            }
        }
        return h;
    }

    async function handle(res) {
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));

            if (res.status === 401 || res.status === 403) {
                AuthService.logout();
                window.location.reload();
            }

            throw new Error(err.message || "API Error");
        }
        return res.json();
    }

    // AUTH
    const login = async (data) => {
        const res = await fetch(`${API}/auth/login`, {
            method: "POST",
            headers: headers(false),
            body: JSON.stringify(data)
        });
        return handle(res);
    };

    const register = async (data) => {
        const res = await fetch(`${API}/auth/register`, {
            method: "POST",
            headers: headers(false),
            body: JSON.stringify(data)
        });
        return handle(res);
    };

    // EMPLOYEES
    const getAll = async (params) => {
        const q = new URLSearchParams(params).toString();

        const res = await fetch(`${API}/employees?${q}`, {
            headers: headers(true)
        });

        return handle(res);
    };

    const getById = async (id) => {
        const res = await fetch(`${API}/employees/${id}`, {
            headers: headers(true)
        });
        return handle(res);
    };

    const add = async (data) => {
        const res = await fetch(`${API}/employees`, {
            method: "POST",
            headers: headers(true),
            body: JSON.stringify(data)
        });
        return handle(res);
    };

    const update = async (id, data) => {
        const res = await fetch(`${API}/employees/${id}`, {
            method: "PUT",
            headers: headers(true),
            body: JSON.stringify(data)
        });
        return handle(res);
    };

    const remove = async (id) => {
        const res = await fetch(`${API}/employees/${id}`, {
            method: "DELETE",
            headers: headers(true)
        });

        if (res.status === 204) return true;
        return handle(res);
    };

    const getDashboard = async () => {
        const res = await fetch(`${API}/employees/dashboard`, {
            headers: headers(true)
        });
        return handle(res);
    };

    return {
        login,
        register,
        getAll,
        getById,
        add,
        update,
        remove,
        getDashboard
    };

})();