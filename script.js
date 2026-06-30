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
// 3. Validação e Simulação do Formulário
// ==========================================
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        // Previne o envio padrão (recarregar a página)
        e.preventDefault();
        
        // Pega os valores dos campos
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        
        // Validação 1: Verifica se os campos estão vazios
        if (name === "" || email === "" || message === "") {
            alert("Erro: Por favor, preencha todos os campos do formulário.");
            return; // Interrompe a execução se houver erro
        }
        
        // Validação 2: Verifica o formato do e-mail com Expressão Regular
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Erro: Por favor, insira um endereço de e-mail válido (ex: usuario@dominio.com).");
            return;
        }
        
        // Simulação do envio (Se passou nas validações)
        const btn = document.querySelector(".submit-btn");
        const originalText = btn.textContent;
        
        // Efeito visual de enviando
        btn.textContent = "Enviando...";
        btn.disabled = true;
        
        // Simula um delay de rede usando setTimeout
        setTimeout(() => {
            // Exibe a mensagem exigida pela atividade
            alert("Mensagem enviada com sucesso!");
            // Limpa o formulário após o envio
            contactForm.reset();
            // Restaura o botão original
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1000);
    });
}
