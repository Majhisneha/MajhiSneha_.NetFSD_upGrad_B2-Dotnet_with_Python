const AuthService = (function () {

    let session = {
        username: null,
        role: null,
        token: null
    };

    const login = async (username, password) => {
        try {
            const res = await StorageService.login({ username, password });

            session.username = res.username;
            session.role = res.role;
            session.token = res.token;

            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const register = async (username, password, role = "Viewer") => {
        try {
            await StorageService.register({ username, password, role });
            return { success: true };
        } catch (err) {
            return { success: false, message: err.message };
        }
    };

    const logout = () => {
        session = { username: null, role: null, token: null };
    };

    const getToken = () => session.token;
    const getRole = () => session.role;
    const getUsername = () => session.username;

    const isAuthenticated = () => !!session.token;

    return {
        login,
        register,
        logout,
        getToken,
        getRole,
        getUsername,
        isAuthenticated
    };

})();