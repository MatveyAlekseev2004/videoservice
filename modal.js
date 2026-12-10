document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("loginModal");
    const modalBody = document.getElementById("loginModalBody");
    const template = document.getElementById("loginTemplate");
    const authBtn = document.querySelector(".header__auth-btn");

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = "";
        document.body.style.paddingRight = "";
        modal.style.paddingRight = "";
    }

    function openModal() {
        const scrollbar = window.innerWidth - document.documentElement.clientWidth;

        if (!modalBody.firstChild) {
            modalBody.append(template.content.cloneNode(true));

            const [login, password] = modalBody.querySelectorAll(".loginField, .passwordField");

            modalBody.querySelector(".login_btn").addEventListener("click", () => {
                if (!login.value.trim() || !password.value.trim()) {
                    alert("Пожалуйста, заполните логин и пароль");
                    return;
                }

                console.log("Успешный вход:", {
                    login: login.value,
                    password: password.value
                });

                closeModal();
            });
        }

        modal.hidden = false;
        modal.style.paddingRight = scrollbar + "px";
        document.body.style.overflow = "hidden";
        document.body.style.paddingRight = scrollbar + "px";
    }

    authBtn?.addEventListener("click", openModal);

    modal.addEventListener("click", (e) => {
        if (e.target.hasAttribute("data-close")) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});
