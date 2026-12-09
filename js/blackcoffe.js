
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.getElementById("siteBurger");
    const nav = document.getElementById("siteNav");
    const year = document.getElementById("currentYear");

    // Автоматично встановлюємо поточний рік у футері.
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Анімація тексту за допомогою бібліотеки Typed.js.
    const typedElement = document.getElementById("typed-text");

    if (typedElement && typeof Typed !== "undefined") {
        new Typed("#typed-text", {
            strings: [
                "щодня",
                "вдома",
                "з насолодою",
                "у будь-який момент"
            ],
            typeSpeed: 65,
            backSpeed: 35,
            backDelay: 1300,
            startDelay: 300,
            loop: true,
            showCursor: true,
            cursorChar: "|",
            smartBackspace: false
        });
    }

    // Перевіряємо наявність елементів мобільного меню.
    if (!burger || !nav) {
        return;
    }

    // Закриття мобільного меню.
    function closeMenu() {
        nav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Відкрити меню");
    }

    // Відкриття та закриття меню кнопкою.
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

    // Закриваємо меню після переходу за посиланням.
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Закриваємо меню при натисканні поза ним.
    document.addEventListener("click", (event) => {
        if (!nav.contains(event.target) && !burger.contains(event.target)) {
            closeMenu();
        }
    });

    // Закриваємо меню клавішею Escape.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
});
