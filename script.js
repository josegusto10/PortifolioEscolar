// Modo Claro/Escuro com localStorage
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

loadTheme();

// Efeito Text Typing na Home
const typingElement = document.getElementById('typing-effect');
const skills = ['HTML', 'CSS', 'JavaScript', 'C#', 'Python', 'Comunicação'];
let skillIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentSkill = skills[skillIndex];
    if (isDeleting) {
        typingElement.textContent = currentSkill.substring(0, charIndex--);
    } else {
        typingElement.textContent = currentSkill.substring(0, charIndex++);
    }

    if (!isDeleting && charIndex === currentSkill.length) {
        setTimeout(() => isDeleting = true, 1000);
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        skillIndex = (skillIndex + 1) % skills.length;
    }

    setTimeout(typeWriter, isDeleting ? 100 : 200);
}

typeWriter();

// Animação Hover em Habilidades
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.1)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// Carrossel de Projetos
const carouselContainer = document.querySelector('.carousel-container');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;

function updateCarousel() {
    const translateX = -currentIndex * 25; // 25% por card
    carouselContainer.style.transform = `translateX(${translateX}%)`;
}

prevBtn.addEventListener('click', () => {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : 3; // 4 cards
    updateCarousel();
});

nextBtn.addEventListener('click', () => {
    currentIndex = currentIndex < 3 ? currentIndex + 1 : 0;
    updateCarousel();
});

// Scroll Reveal (simples com IntersectionObserver)
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(section);
});

// ===== MÁSCARA DE TELEFONE =====
  const telefoneInput = document.getElementById("telefone");
  if (telefoneInput) {
    telefoneInput.addEventListener("input", function (e) {
      let input = e.target.value.replace(/\D/g, "");
      if (input.length > 11) input = input.substring(0, 11);

      if (input.length > 10) {
        input = input.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (input.length > 6) {
        input = input.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
      } else if (input.length > 2) {
        input = input.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
      } else {
        input = input.replace(/^(\d*)$/, "($1");
      }

      e.target.value = input;
    });
  }

// Validação e Modal no Formulário
const form = document.getElementById('contact-form');
const modal = document.getElementById('modal');
const closeModal = document.querySelector('.close');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validações
    const nomeRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nomeRegex.test(nome)) {
        alert('Nome deve conter apenas letras e espaços.');
        return;
    }
    if (!emailRegex.test(email)) {
        alert('E-mail inválido.');
        return;
    }
    if (!mensagem.trim()) {
        alert('Mensagem é obrigatória.');
        return;
    }

    // Simular envio (em produção, use fetch ou AJAX)
    modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const fab = document.getElementById('github-fab')});

  // clique suave com efeito de feedback
  fab.addEventListener('click', (e) => {
    // feedback visual rápido
    fab.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(.92)' },
      { transform: 'scale(1)' }
    ], { duration: 260, easing: 'cubic-bezier(.2,.9,.3,1)' });

    // se quiser: enviar evento para analytics (descomente e adapte)
    // if (window.gtag) gtag('event','click',{event_category:'fab',event_label:'github'});
  });
