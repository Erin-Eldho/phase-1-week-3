class FormValidator {
    constructor(form, rules) {
        this.form = form;
        this.rules = rules;
        this.form.addEventListener("blur", (event) => {
            const fieldName = event.target.name;
            if (this.rules[fieldName]) {
                this.validateField(fieldName);
            }
        }, true);
        this.form.addEventListener("submit", (event) => {
            if (!this.validateForm()) {
                event.preventDefault();
            }
        });
    }
    
    getFields(name) {
        const field = this.form.elements.namedItem(name);
        if (!field) {
            return [];
        }
        return field instanceof RadioNodeList
            ? Array.from(field)
            : [field];
    }
    
    getValue(name) {
        const fields = this.getFields(name);
        if (fields.length === 0) {
            return "";
        }
        if (fields[0].type === "radio") {
            const selected = fields.find(function (field) {
                return field.checked;
            });
            return selected ? selected.value : "";
        }
        if (fields[0].type === "checkbox") {
            return fields[0].checked ? fields[0].value : "";
        }
        return fields[0].value;
    }
    
    validateField(name) {
        const value = this.getValue(name);
        const fields = this.getFields(name);
        const errorElement = this.form.querySelector(
            `[data-error-for="${name}"]`
        );
        let errorMessage = "";
        for (const rule of this.rules[name]) {
            let isValid = true;
            switch (rule.type) {
                case "required":
                    if (fields[0].type === "checkbox") {
                        isValid = fields[0].checked;
                    } else {
                        isValid = value.trim() !== "";
                    }
                    break;
                case "minLength":
                    isValid = value.length >= rule.value;
                    break;
                case "maxLength":
                    isValid = value.length <= rule.value;
                    break;
                case "pattern":
                    isValid = rule.value.test(value);
                    break;
                case "email":
                    isValid = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
                    break;
                case "match":
                    isValid = value === this.getValue(rule.otherField);
                    break;
                case "custom":
                    isValid = rule.fn(value);
                    break;
            }
            if (!isValid) {
                errorMessage = rule.message;
                break;
            }
        }
        fields.forEach(function (field) {
            field.classList.toggle("is-invalid", errorMessage !== "");
            field.classList.toggle("is-valid", errorMessage === "");
        });
        errorElement.textContent = errorMessage;
        return errorMessage === "";
    }
    
    validateForm() {
        let isValid = true;
        for (const fieldName in this.rules) {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        }
        return isValid;
    }
}

// Validation rules for the registration form
const registrationRules = {
    name: [
        {
            type: "required",
            message: "Full name is required."
        },
        {
            type: "minLength",
            value: 3,
            message: "Name must contain at least 3 characters."
        },
        {
            type: "maxLength",
            value: 50,
            message: "Name cannot exceed 50 characters."
        },
        {
            type: "pattern",
            value: /^[A-Za-z ]+$/,
            message: "Name can contain only letters and spaces."
        }
    ],
    email: [
        {
            type: "required",
            message: "Email is required."
        },
        {
            type: "email",
            message: "Enter a valid email address."
        }
    ],
    phone: [
        {
            type: "required",
            message: "Phone number is required."
        },
        {
            type: "pattern",
            value: /^[0-9]{10}$/,
            message: "Phone number must contain exactly 10 digits."
        }
    ],
    username: [
        {
            type: "required",
            message: "Username is required."
        },
        {
            type: "minLength",
            value: 4,
            message: "Username must contain at least 4 characters."
        },
        {
            type: "maxLength",
            value: 20,
            message: "Username cannot exceed 20 characters."
        },
        {
            type: "pattern",
            value: /^[A-Za-z0-9_.]+$/,
            message: "Username can contain letters, numbers, underscores and dots."
        }
    ],
    password: [
        {
            type: "required",
            message: "Password is required."
        },
        {
            type: "minLength",
            value: 8,
            message: "Password must contain at least 8 characters."
        },
        {
            type: "maxLength",
            value: 30,
            message: "Password cannot exceed 30 characters."
        }
    ],
    "confirm-password": [
        {
            type: "required",
            message: "Please confirm your password."
        },
        {
            type: "match",
            otherField: "password",
            message: "Passwords do not match."
        }
    ],
    "job-title": [
        {
            type: "required",
            message: "Please select a job title."
        }
    ],
    notifications: [
        {
            type: "required",
            message: "Please select a notification preference."
        }
    ],
    experience: [
        {
            type: "custom",
            fn: function (value) {
                return value === "" ||
                    (Number(value) >= 0 && Number(value) <= 50);
            },
            message: "Experience must be between 0 and 50 years."
        }
    ],
    terms: [
        {
            type: "required",
            message: "You must accept the terms and conditions."
        }
    ]
};

// Initialize the validator
const registrationForm = document.querySelector("form");
const validator = new FormValidator(
    registrationForm,
    registrationRules
);
