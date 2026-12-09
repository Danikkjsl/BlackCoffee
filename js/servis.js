
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. МОБІЛЬНЕ МЕНЮ
    // ==========================================

    const burger = document.getElementById("siteBurger");
    const nav = document.getElementById("siteNav");

    if (burger && nav) {

        function closeMenu() {
            nav.classList.remove("open");
            burger.classList.remove("open");
            burger.setAttribute("aria-expanded", "false");
            burger.setAttribute("aria-label", "Відкрити меню");
        }

        burger.addEventListener("click", (event) => {
            event.stopPropagation();

            const isOpen = nav.classList.toggle("open");

            burger.classList.toggle("open", isOpen);
            burger.setAttribute("aria-expanded", String(isOpen));
            burger.setAttribute(
                "aria-label",
                isOpen ? "Закрити меню" : "Відкрити меню"
            );
        });

        nav.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                closeMenu();
            }
        });

        document.addEventListener("click", (event) => {
            if (!nav.contains(event.target) &&
                !burger.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }

    // ==========================================
    // 2. АВТОМАТИЧНИЙ РІК У ФУТЕРІ
    // ==========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // ==========================================
    // 3. ОТРИМАННЯ ЕЛЕМЕНТІВ ФОРМИ
    // ==========================================

    const form = document.getElementById("diagnosticForm");
    const submitBtn = document.getElementById("submitBtn");

    const modal = document.getElementById("successModal");
    const closeModalBtn = document.getElementById("closeModalBtn");

    if (!form) return;

    const username = document.getElementById("username");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const deviceModel = document.getElementById("deviceModel");
    const message = document.getElementById("message");
    const agreement = document.getElementById("agreement");

    const deviceTypeError = document.getElementById("deviceTypeError");

    const radioButtons = form.querySelectorAll(
        'input[name="deviceType"]'
    );

    // ==========================================
    // 4. REGEX - РЕГУЛЯРНІ ВИРАЗИ
    // ==========================================

    const REGEX_NAME =
        /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ'’\-\s]{2,60}$/;

    const REGEX_PHONE =
        /^\+380\d{9}$/;

    const REGEX_EMAIL =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const REGEX_MODEL =
        /^[a-zA-Zа-яА-ЯіІїЇєЄґҐ0-9\s\-./()+]{2,80}$/;

    // ==========================================
    // 5. ФУНКЦІЇ СТАНІВ ПОЛІВ
    // ==========================================

    function showError(field, errorElement, text) {
        field.classList.add("is-invalid");
        field.classList.remove("is-valid");

        field.setAttribute("aria-invalid", "true");

        errorElement.textContent = text;
        errorElement.hidden = false;
    }

    function showSuccess(field, errorElement) {
        field.classList.remove("is-invalid");
        field.classList.add("is-valid");

        field.setAttribute("aria-invalid", "false");

        errorElement.textContent = "";
        errorElement.hidden = true;
    }

    function resetFieldState(field, errorElement) {
        field.classList.remove("is-invalid", "is-valid");

        field.setAttribute("aria-invalid", "false");

        errorElement.textContent = "";
        errorElement.hidden = true;
    }

    // ==========================================
    // 6. ПЕРЕВІРКА ІМЕНІ
    // ==========================================

    function validateName() {
        const value = username.value.trim();
        const error = document.getElementById("usernameError");

        if (!value) {
            showError(username, error, "Введіть ім'я та прізвище.");
            return false;
        }

        if (!REGEX_NAME.test(value)) {
            showError(
                username,
                error,
                "Використовуйте лише літери, пробіли, дефіс та апостроф (2–60 символів)."
            );
            return false;
        }

        showSuccess(username, error);
        return true;
    }

    // ==========================================
    // 7. ПЕРЕВІРКА ТЕЛЕФОНУ
    // ==========================================

    function validatePhone() {
        const value = phone.value.trim();
        const error = document.getElementById("phoneError");

        if (!value) {
            showError(phone, error, "Введіть номер телефону.");
            return false;
        }

        if (!REGEX_PHONE.test(value)) {
            showError(
                phone,
                error,
                "Введіть номер у форматі +380XXXXXXXXX."
            );
            return false;
        }

        showSuccess(phone, error);
        return true;
    }

    // ==========================================
    // 8. ПЕРЕВІРКА EMAIL
    // ==========================================

    function validateEmail() {
        const value = email.value.trim();
        const error = document.getElementById("emailError");

        if (!value) {
            showError(email, error, "Введіть електронну пошту.");
            return false;
        }

        if (!REGEX_EMAIL.test(value)) {
            showError(
                email,
                error,
                "Введіть коректну електронну адресу."
            );
            return false;
        }

        showSuccess(email, error);
        return true;
    }

    // ==========================================
    // 9. ПЕРЕВІРКА БРЕНДУ ТА МОДЕЛІ
    // ==========================================

    function validateDeviceModel() {
        const value = deviceModel.value.trim();
        const error = document.getElementById("deviceModelError");

        if (!value) {
            showError(
                deviceModel,
                error,
                "Вкажіть бренд та модель кавомашини."
            );
            return false;
        }

        if (!REGEX_MODEL.test(value)) {
            showError(
                deviceModel,
                error,
                "Введіть коректну назву моделі (2–80 символів)."
            );
            return false;
        }

        showSuccess(deviceModel, error);
        return true;
    }

    // ==========================================
    // 10. ПЕРЕВІРКА ТИПУ КАВОМАШИНИ
    // ==========================================

    function validateDeviceType() {
        const selected = form.querySelector(
            'input[name="deviceType"]:checked'
        );

        if (!selected) {
            deviceTypeError.textContent =
                "Оберіть тип кавомашини.";

            deviceTypeError.hidden = false;

            return false;
        }

        deviceTypeError.textContent = "";
        deviceTypeError.hidden = true;

        return true;
    }

    // ==========================================
    // 11. ПЕРЕВІРКА ОПИСУ НЕСПРАВНОСТІ
    // ==========================================

    function validateMessage() {
        const value = message.value.trim();
        const error = document.getElementById("messageError");

        if (!value) {
            showError(
                message,
                error,
                "Опишіть несправність кавомашини."
            );
            return false;
        }

        if (value.length < 10) {
            showError(
                message,
                error,
                "Опис повинен містити щонайменше 10 символів."
            );
            return false;
        }

        showSuccess(message, error);
        return true;
    }

    // ==========================================
    // 12. ПЕРЕВІРКА ЗГОДИ
    // ==========================================

    function validateAgreement() {
        const error = document.getElementById("agreementError");

        if (!agreement.checked) {
            agreement.classList.add("is-invalid");
            agreement.setAttribute("aria-invalid", "true");

            error.textContent =
                "Необхідно погодитися на обробку персональних даних.";

            error.hidden = false;

            return false;
        }

        agreement.classList.remove("is-invalid");
        agreement.setAttribute("aria-invalid", "false");

        error.textContent = "";
        error.hidden = true;

        return true;
    }

    // ==========================================
    // 13. ЗАГАЛЬНА ПЕРЕВІРКА ФОРМИ
    // ==========================================

    function validateAll() {
        const results = [
            validateName(),
            validatePhone(),
            validateEmail(),
            validateDeviceModel(),
            validateDeviceType(),
            validateMessage(),
            validateAgreement()
        ];

        return results.every(Boolean);
    }

    // ==========================================
    // 14. ВІЗУАЛЬНИЙ СТАН КНОПКИ
    // ==========================================

    function updateSubmitButtonVisualState() {
        const isValid =
            REGEX_NAME.test(username.value.trim()) &&
            REGEX_PHONE.test(phone.value.trim()) &&
            REGEX_EMAIL.test(email.value.trim()) &&
            REGEX_MODEL.test(deviceModel.value.trim()) &&
            !!form.querySelector('input[name="deviceType"]:checked') &&
            message.value.trim().length >= 10 &&
            agreement.checked;

        submitBtn.classList.toggle("is-passive", !isValid);
    }

    // ==========================================
    // 15. ДИНАМІЧНА ВИСОТА TEXTAREA
    // ==========================================

    function autoResizeTextarea() {
        message.style.height = "auto";
        message.style.height = message.scrollHeight + "px";
    }

    message.addEventListener("input", () => {
        autoResizeTextarea();
    });

    // ==========================================
    // 16. АВТОМАТИЧНИЙ ФОРМАТ ТЕЛЕФОНУ
    // ==========================================

    phone.addEventListener("input", () => {
        let value = phone.value.replace(/[^\d+]/g, "");

        if (value.startsWith("0")) {
            value = "+38" + value;
        } else if (value.startsWith("380")) {
            value = "+" + value;
        }

        phone.value = value;

        updateSubmitButtonVisualState();
    });

    // ==========================================
    // 17. ДИНАМІЧНА ВАЛІДАЦІЯ ПОЛІВ
    // ==========================================

    const validationFields = [
        {
            field: username,
            validate: validateName
        },
        {
            field: phone,
            validate: validatePhone
        },
        {
            field: email,
            validate: validateEmail
        },
        {
            field: deviceModel,
            validate: validateDeviceModel
        },
        {
            field: message,
            validate: validateMessage
        }
    ];

    validationFields.forEach(({ field, validate }) => {

        field.addEventListener("blur", () => {
            validate();
            updateSubmitButtonVisualState();
        });

        field.addEventListener("input", () => {
            if (field.classList.contains("is-invalid") ||
                field.classList.contains("is-valid")) {
                validate();
            }

            updateSubmitButtonVisualState();
        });
    });

    radioButtons.forEach(radio => {
        radio.addEventListener("change", () => {
            validateDeviceType();
            updateSubmitButtonVisualState();
        });
    });

    agreement.addEventListener("change", () => {
        validateAgreement();
        updateSubmitButtonVisualState();
    });

    // ==========================================
    // 18. МОДАЛЬНЕ ВІКНО
    // ==========================================

    let previousFocus = null;

    function openModal() {
        if (!modal) return;

        previousFocus = document.activeElement;

        modal.hidden = false;
        document.body.style.overflow = "hidden";

        closeModalBtn.focus();
    }

    function closeModal() {
        if (!modal || modal.hidden) return;

        modal.hidden = true;
        document.body.style.overflow = "";

        form.reset();

        validationFields.forEach(({ field }) => {
            const error = document.getElementById(
                field.id + "Error"
            );

            resetFieldState(field, error);
        });

        const agreementError =
            document.getElementById("agreementError");

        resetFieldState(agreement, agreementError);

        deviceTypeError.textContent = "";
        deviceTypeError.hidden = true;

        message.style.height = "";

        submitBtn.classList.add("is-passive");

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    closeModalBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });

    // ==========================================
    // 19. ВІДПРАВЛЕННЯ ФОРМИ
    // ==========================================

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (validateAll()) {
            openModal();
        } else {
            const firstInvalid = form.querySelector(
                ".is-invalid"
            );

            if (firstInvalid) {
                firstInvalid.focus();
            }
        }

        updateSubmitButtonVisualState();
    });

});
