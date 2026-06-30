// ==========================================
// 1. Menu Responsivo (Mobile)
// ==========================================
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");

// Adiciona o evento de clique para abrir/fechar o menu no celular
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Fecha o menu ao clicar em qualquer link (útil para navegação por âncoras)
document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
}));

// ==========================================
// 2. Alternância de Tema (Claro/Escuro)
// ==========================================
const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

// Verifica se há o clique no botão de tema e altera a classe do body
if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");
        // Altera o ícone de acordo com o tema atual
        if (body.classList.contains("dark-mode")) {
            themeToggleBtn.textContent = "🌙";
        } else {
            themeToggleBtn.textContent = "☀️";
        }
    });
}

// ==========================================
// 3. Toast de notificação estilizado
// ==========================================
function showToast(message, type = "success") {
    // Remove toast anterior se existir
    const existing = document.getElementById("toast-notification");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.textContent = message;

    const isSuccess = type === "success";
    Object.assign(toast.style, {
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        background: isSuccess
            ? "linear-gradient(135deg, #22c55e, #16a34a)"
            : "linear-gradient(135deg, #ef4444, #dc2626)",
        color: "#fff",
        padding: "1rem 1.75rem",
        borderRadius: "12px",
        fontWeight: "600",
        fontSize: "0.95rem",
        boxShadow: isSuccess
            ? "0 8px 30px rgba(34,197,94,0.4)"
            : "0 8px 30px rgba(239,68,68,0.4)",
        zIndex: "9999",
        opacity: "0",
        transform: "translateY(20px)",
        transition: "opacity 0.35s, transform 0.35s",
        maxWidth: "320px",
        cursor: "default",
        fontFamily: "'Inter', sans-serif"
    });

    document.body.appendChild(toast);

    // Anima entrada
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            toast.style.opacity = "1";
            toast.style.transform = "translateY(0)";
        });
    });

    // Remove após 4s
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// ==========================================
// 4. Formulário de Contato — abre Gmail
// ==========================================
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name    = document.getElementById("name").value.trim();
        const email   = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validação: campos vazios
        if (name === "" || email === "" || message === "") {
            showToast("⚠️ Preencha todos os campos antes de enviar.", "error");
            return;
        }

        // Validação: formato de e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast("⚠️ Insira um e-mail válido (ex: usuario@dominio.com).", "error");
            return;
        }

        // Monta o link mailto: com os dados do formulário
        const subject = encodeURIComponent(`Contato do Portfólio — ${name}`);
        const body    = encodeURIComponent(
            `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`
        );
        const mailtoLink = `mailto:jeannn.dev@gmail.com?subject=${subject}&body=${body}`;

        // Efeito visual no botão
        const btn = document.querySelector(".submit-btn");
        const originalText = btn.textContent;
        btn.textContent = "Abrindo Gmail...";
        btn.disabled = true;

        // Abre o cliente de e-mail
        window.location.href = mailtoLink;

        // Reseta o formulário e mostra o toast de sucesso
        setTimeout(() => {
            showToast("✅ Gmail aberto! Revise e envie a mensagem.");
            contactForm.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1200);
    });
}

