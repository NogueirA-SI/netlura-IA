// Gerenciador de Tema - Dark Mode e Light Mode

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;

// Temas disponíveis
const THEMES = {
    DARK: 'dark',
    LIGHT: 'light'
};

// Inicializar o tema ao carregar a página
function initializeTheme() {
    // Verificar preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Se não houver preferência salva, usar preferência do sistema
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? THEMES.DARK : THEMES.LIGHT);
    
    setTheme(theme);
}

// Configurar tema
function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

// Atualizar ícone do tema
function updateThemeIcon(theme) {
    themeIcon.textContent = theme === THEMES.DARK ? '☀️' : '🌙';
}

// Alternar entre light e dark mode
function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    setTheme(newTheme);
}

// Evento do botão tema
themeToggle.addEventListener('click', toggleTheme);

// Eventos de seleção de perfil
function saveActiveProfile(profileName, profileImage) {
    localStorage.setItem('perfilAtivoNome', profileName);
    localStorage.setItem('perfilAtivoImagem', profileImage);
}

function setupProfileSelection() {
    const profileLinks = document.querySelectorAll('.profiles ul li a');
    profileLinks.forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            const perfil = link.querySelector('figcaption')?.textContent?.trim() || 'Perfil';
            const imagem = link.querySelector('img')?.src || '';
            saveActiveProfile(perfil, imagem);
            const targetHref = link.getAttribute('href');
            if (targetHref) {
                window.location.href = targetHref;
            }
        });
    });
}

// Inicializar ao carregar a página sem bloquear a main thread
function scheduleInit() {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            initializeTheme();
            setupProfileSelection();
        }, { timeout: 1000 });
    } else {
        window.addEventListener('DOMContentLoaded', () => {
            initializeTheme();
            setupProfileSelection();
        });
    }
}

scheduleInit();
