import { employeeService } from './employeeService.js';

/**
 * Validates employee form data.
 * @returns {object} { isValid: boolean, errors: { fieldName: message } }
 */
function validateEmployeeForm(formData, currentId = null) {
    const errors = {};

    // Required fields
    if (!formData.firstName || !formData.firstName.trim()) errors.firstName = "First name is required.";
    if (!formData.lastName || !formData.lastName.trim()) errors.lastName = "Last name is required.";
    if (!formData.email || !formData.email.trim()) errors.email = "Email is required.";
    if (!formData.phone || !formData.phone.trim()) errors.phone = "Phone is required.";
    if (!formData.department) errors.department = "Department is required.";
    if (!formData.designation || !formData.designation.trim()) errors.designation = "Designation is required.";
    if (!formData.salary) errors.salary = "Salary is required.";
    if (!formData.joinDate) errors.joinDate = "Join date is required.";

    // Email Format
    if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
        errors.email = "Invalid email format.";
    }

    // Duplicate Email
    if (formData.email && employeeService.checkEmailExists(formData.email, currentId)) {
        errors.email = "Email already exists.";
    }

    // Phone Format (10 digits)
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
        errors.phone = "Phone must be 10 digits.";
    }

    // Salary
    if (formData.salary && (isNaN(formData.salary) || Number(formData.salary) <= 0)) {
        errors.salary = "Salary must be a positive number.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

function validateAuthForm(formData, type) {
    const errors = {};

    if (!formData.username || !formData.username.trim()) errors.username = "Username is required.";
    
    if (type === 'signup') {
        if (!formData.password || formData.password.length < 6) errors.password = "Password must be at least 6 characters.";
        if (formData.password !== formData.confirmPassword) errors.confirmPassword = "Passwords do not match.";
    } else {
        if (!formData.password) errors.password = "Password is required.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

export const validationService = {
    validateEmployeeForm,
    validateAuthForm
};