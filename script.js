const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
const themeToggle = document.getElementById('theme-toggle');

// ---------- Lógica da Calculadora ----------
buttons.forEach(button => {
    button.addEventListener('click', () => handleClick(button.textContent));
});

function handleClick(value) {
    if (value === 'C') {
        display.value = '';
    } else if (value === '<') {
        display.value = display.value.slice(0, -1);
    } else if (value === '=') {
        try {
            display.value = eval(display.value) || '';
        } catch {
            display.value = 'Erro';
        }
    } else if (value !== '🌙 Modo Escuro' && value !== '☀️ Modo Claro') {
        if (display.value === 'Erro') display.value = '';
        display.value += value;
    }
}

// Suporte ao teclado
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        display.value += key;
    } else if (key === 'Enter') {
        try {
            display.value = eval(display.value) || '';
        } catch {
            display.value = 'Erro';
        }
    } else if (key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    } else if (key === 'Escape') {
        display.value = '';
    }
});

// ---------- Alternância de Tema ----------
function setTheme(isLight) {
    if (isLight) {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '☀️ Modo Claro';
    } else {
        document.body.classList.remove('light-mode');
        themeToggle.textContent = '🌙 Modo Escuro';
    }
}

// Carregar preferência salva
const savedTheme = localStorage.getItem('theme');
setTheme(savedTheme === 'light');

// Botão de alternância
themeToggle.addEventListener('click', () => {
    const isLight = !document.body.classList.contains('light-mode');
    setTheme(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});
