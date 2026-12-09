document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       MOBILE MENU
    ================================= */

    const burger = document.getElementById("siteBurger");
    const nav = document.getElementById("siteNav");

    function closeMenu() {
        if (!burger || !nav) return;

        nav.classList.remove("open");
        burger.classList.remove("open");

        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Відкрити меню");
    }

    if (burger && nav) {

        burger.addEventListener("click", (event) => {

            event.stopPropagation();

            const isOpen = nav.classList.toggle("open");

            burger.classList.toggle("open", isOpen);

            burger.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            burger.setAttribute(
                "aria-label",
                isOpen ? "Закрити меню" : "Відкрити меню"
            );
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {

            if (
                !nav.contains(event.target) &&
                !burger.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMenu();
            }
        });
    }


    /* ================================
       BRAND FILTERS
    ================================= */

    const filterButtons = [
        ...document.querySelectorAll(".filter-btn")
    ];

    const products = [
        ...document.querySelectorAll(".product")
    ];

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterButtons.forEach((item) => {
                item.classList.toggle(
                    "active",
                    item === button
                );
            });

            const selectedBrand = button.dataset.brand;

            products.forEach((product) => {

                product.hidden =
                    selectedBrand !== "all" &&
                    product.dataset.brand !== selectedBrand;

            });
        });
    });


    /* ================================
       SHOPPING CART
    ================================= */

    const cart = document.getElementById("cart");
    const cartButton = document.getElementById("cartBtn");
    const cartClose = document.getElementById("cartClose");

    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");

    const totalElement = document.getElementById("total");

    const checkoutButton =
        document.getElementById("checkoutBtn");


    /* ================================
       MODAL WINDOW
    ================================= */

    const modal = document.getElementById("modal");

    const modalClose =
        document.getElementById("closeModal");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalText =
        document.getElementById("modalText");


    let items = [];


    /* FORMAT PRICE */

    const formatMoney = (amount) => {
        return Number(amount).toLocaleString("uk-UA");
    };


    /* RENDER CART */

    function renderCart() {

        if (!cartItems || !cartCount || !totalElement) {
            return;
        }

        // Кількість товарів
        cartCount.textContent = items.reduce(
            (sum, item) => sum + item.qty,
            0
        );

        // Очищення кошика
        cartItems.innerHTML = "";


        // Відображення товарів
        items.forEach((item, index) => {

            const row = document.createElement("div");

            row.className = "cart-line";


            const info = document.createElement("div");

            const name = document.createElement("strong");

            const detail = document.createElement("small");

            const removeButton =
                document.createElement("button");


            name.textContent = item.name;

            detail.textContent =
                `${item.qty} × ${formatMoney(item.price)} ₴`;


            info.append(name, detail);


            // Кнопка видалення
            removeButton.className = "remove-item";

            removeButton.type = "button";

            removeButton.textContent = "Видалити";


            removeButton.addEventListener("click", () => {

                items.splice(index, 1);

                renderCart();

            });


            row.append(info, removeButton);

            cartItems.append(row);

        });


        // Загальна сума
        const total = items.reduce(
            (sum, item) => sum + item.qty * item.price,
            0
        );

        totalElement.textContent = formatMoney(total);

    }


    /* OPEN CART */

    if (cartButton && cart) {

        cartButton.addEventListener("click", () => {

            cart.classList.add("open");

        });
    }


    /* CLOSE CART */

    if (cartClose && cart) {

        cartClose.addEventListener("click", () => {

            cart.classList.remove("open");

        });
    }


    /* ================================
       ADD PRODUCTS TO CART
    ================================= */

    document.querySelectorAll(".add-btn").forEach((button) => {

        button.addEventListener("click", () => {

            const product = button.closest(".product");

            if (!product) return;


            // Назва товару
            const name =
                product.dataset.name ||
                product.querySelector("h3")?.textContent.trim() ||
                "Кавомашина";


            // Ціна товару
            const price = Number(
                product.dataset.price ||
                product.querySelector(".price")
                    ?.textContent.replace(/[^\d]/g, "") ||
                0
            );


            // Перевірка, чи є товар у кошику
            const existingItem = items.find(
                (item) => item.name === name
            );


            if (existingItem) {

                existingItem.qty += 1;

            } else {

                items.push({
                    name: name,
                    price: price,
                    qty: 1
                });

            }


            renderCart();


            // Автоматичне відкриття кошика
            if (cart) {

                cart.classList.add("open");

            }

        });

    });


    /* ================================
       CHECKOUT
    ================================= */

    if (checkoutButton) {

        checkoutButton.addEventListener("click", () => {

            if (!modal || !modalTitle || !modalText) {
                return;
            }


            if (items.length === 0) {

                modalTitle.textContent = "Кошик порожній";

                modalText.textContent =
                    "Додайте кавомашину до кошика, щоб оформити замовлення.";

            } else {

                modalTitle.textContent = "Замовлення";

                modalText.textContent =
                    "Кошик сформовано. Для завершення замовлення зателефонуйте: 098 941 20 27.";

            }


            modal.classList.add("open");

        });

    }


    /* ================================
       CLOSE MODAL
    ================================= */

    if (modalClose && modal) {

        modalClose.addEventListener("click", () => {

            modal.classList.remove("open");

        });

    }


    // Закриття натисканням за межами вікна
    if (modal) {

        modal.addEventListener("click", (event) => {

            if (event.target === modal) {

                modal.classList.remove("open");

            }

        });

    }


    /* ================================
       INITIALIZATION
    ================================= */

    renderCart();

});