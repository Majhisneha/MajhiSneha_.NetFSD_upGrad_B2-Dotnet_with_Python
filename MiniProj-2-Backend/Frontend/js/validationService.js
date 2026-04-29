const ValidationService = (function () {

    // --- CLIENT SIDE VALIDATION ONLY ---
    const validateEmployeeForm = function (form) {

        const phone = $('#employeePhone')[0];

        phone.setCustomValidity('');

        // Bootstrap validation check
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return false;
        }

        // Custom rule: phone 10 digits
        const phoneVal = $('#employeePhone').val();

        if (!/^\d{10}$/.test(phoneVal)) {
            phone.setCustomValidity('Invalid phone number');
            form.classList.add('was-validated');
            return false;
        }

        return true;
    };

    // --- RESET FORM ---
    const resetFormValidation = function (form) {
        form.classList.remove('was-validated');
        form.reset();
        $('#employeePhone')[0].setCustomValidity('');
    };

    // --- SERVER ERROR MAPPING (API → UI) ---
    const mapServerErrors = function (error) {

        if (!error) return;

        // ASP.NET validation errors
        if (error.errors) {
            for (const key in error.errors) {

                const field = '#employee' + key.charAt(0).toUpperCase() + key.slice(1);
                const input = $(field);
                const msg = Array.isArray(error.errors[key])
                    ? error.errors[key][0]
                    : error.errors[key];

                if (input.length) {
                    input.addClass('is-invalid');
                    input[0].setCustomValidity(msg);
                }
            }
        }

        // fallback message
        else if (error.message) {
            alert(error.message);
        }
    };

    return {
        validateEmployeeForm,
        resetFormValidation,
        mapServerErrors
    };

})();