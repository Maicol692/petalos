// Mensajes románticos personalizados (expandidos)
const romanticMessages = [
    "Me haces muy feliz y quiero que siempre estes a mi lado para compartir esta felicidad contigo y solamente contigo  ✨",
    "Tu sonrisa es tan hermosa y calida que me hace querer pensar en tonterias para solo voverla a escucharla, amo tu sonrisa",
    "Contigo descubri que era amar, que amar no es irse sino luchar y hacer lo imposible por esa persona y tú eres esa persona, luchare por tu amor",
    "Hellen eres mi razon de levantarme temprano, de esforzarme y ser mejor persona, para llegar a ser tan increible como lo eres tú",
    "Quiero tener en mi vida para siempre, incluso cuando seamos abuelitos, porque te juro que lo que más deseo es envejecer a tu lado",
    "Eres todo lo que una vez soñe,  una mujer increible, hermosa, inteligente, responsable y que siempre quiere salir adelante, eres mi sueño hecho realidad",
    "Tus manitas son tan pequeñas que quiero tomarlas y nunca soltarlas, quiero siempre sostenerlas porque son las manitas más bonitas que vere",
    "Amo la forma en que me miras, como si fuera lo más importante del mundo, como si fuera el unico en el mundo",
    "Cada día a tu lado es unico porque siempre experimentamos algo nuevo juntos y eso es lo hermoso de nuestra relacion, no es repetitiva si no hermosa",
    "Cuando más necesito tu presencia siempre estas ahi para mi con un te amo, que siempre me vas apoyar y un gran beso, por eso siempre estaras en mi corazon",
    "Eres increible porque puedes estar cansada, con dolor e incluso triste, pero con todo eso no te rindes, por eso te he admirado desde un inicio",
    "Tu amor es el regalo más precioso que he recibido",
    "Estoy muy orgulloso de lo inteligente que eres mi niña",
    "contigo tengo 3 cosas claras, siempre habra amor, apoyo y enojos de amor jijjiji y mucha felicidad, te amo mucho",
    "Nunca me ire de tu vida pinki promises, siempre seremos tu y yo",
    "Amo a hellen sharloth tal cual como es y prometo amarla asi hasta mis ultimos dias porque ella es mi felicida, eres mi todo"
];

let currentMessageIndex = 0;
let availablePetals = [];
let totalPetals = 16; // 8 exteriores + 8 interiores

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

function createFlower() {
    const flowerContainer = document.getElementById('flowerContainer');
    
    // Limpiar pétalos existentes
    const existingPetals = flowerContainer.querySelectorAll('.petal, .inner-petal');
    existingPetals.forEach(petal => petal.remove());
    
    availablePetals = [];
    
    // Crear pétalos exteriores (8)
    for (let i = 0; i < 8; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal regenerating';
        
        const angle = (i * 45) - 90;
        const radius = 75; // Reducido de 120 a 75
        const x = Math.cos(angle * Math.PI / 180) * radius;
        const y = Math.sin(angle * Math.PI / 180) * radius;
        
        petal.style.left = `calc(50% + ${x}px - 35px)`;
        petal.style.top = `calc(50% + ${y}px - 50px)`;
        petal.style.transform = `rotate(${angle + 90}deg)`;
        
        petal.addEventListener('click', (e) => clickPetal(petal, i, e));
        
        // Agregar gotas de rocío aleatorias
        if (Math.random() > 0.6) {
            const dewDrop = document.createElement('div');
            dewDrop.className = 'dew-drop';
            dewDrop.style.top = Math.random() * 60 + 20 + '%';
            dewDrop.style.left = Math.random() * 40 + 30 + '%';
            petal.appendChild(dewDrop);
        }
        
        flowerContainer.appendChild(petal);
        availablePetals.push(petal);
        
        setTimeout(() => {
            petal.classList.remove('regenerating');
        }, i * 150);
    }
    
    // Crear pétalos interiores (8)
    for (let i = 0; i < 8; i++) {
        const innerPetal = document.createElement('div');
        innerPetal.className = 'inner-petal regenerating';
        
        const angle = (i * 45) - 67.5; // Ligeramente rotados respecto a los exteriores
        const radius = 45; // Reducido de 75 a 45
        const x = Math.cos(angle * Math.PI / 180) * radius;
        const y = Math.sin(angle * Math.PI / 180) * radius;
        
        innerPetal.style.left = `calc(50% + ${x}px - 25px)`;
        innerPetal.style.top = `calc(50% + ${y}px - 35px)`;
        innerPetal.style.transform = `rotate(${angle + 90}deg)`;
        
        innerPetal.addEventListener('click', (e) => clickPetal(innerPetal, i + 8, e));
        
        flowerContainer.appendChild(innerPetal);
        availablePetals.push(innerPetal);
        
        setTimeout(() => {
            innerPetal.classList.remove('regenerating');
        }, (i + 8) * 150);
    }

    // Agregar destellos aleatorios
    setTimeout(() => {
        createSparkles();
    }, 2000);
}

function createSparkles() {
    const flowerContainer = document.getElementById('flowerContainer');
    
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 300 + 50 + 'px';
        sparkle.style.top = Math.random() * 300 + 50 + 'px';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        
        flowerContainer.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 6000);
    }
    
    // Repetir cada 8 segundos
    setTimeout(createSparkles, 8000);
}

function clickPetal(petal, petalIndex, event) {
    if (petal.classList.contains('clicked')) return;
    
    event.stopPropagation();
    
    // Marcar pétalo como clickeado
    petal.classList.add('clicked');
    availablePetals = availablePetals.filter(p => p !== petal);
    
    // Mostrar mensaje
    showMessage(romanticMessages[currentMessageIndex]);
    currentMessageIndex = (currentMessageIndex + 1) % romanticMessages.length;
    
    // Crear corazones flotantes mejorados
    createFloatingHearts(event);
    
    // Si no quedan pétalos, regenerar la flor
    if (availablePetals.length === 0) {
        setTimeout(() => {
            showRegenerationMessage();
            setTimeout(() => {
                createFlower();
            }, 1500);
        }, 2000);
    }
}

function showMessage(message) {
    const messageDisplay = document.getElementById('messageDisplay');
    const messageText = document.getElementById('messageText');
    
    messageText.textContent = message;
    messageDisplay.classList.add('show');
}

function closeMessage() {
    const messageDisplay = document.getElementById('messageDisplay');
    messageDisplay.classList.remove('show');
}

function showRegenerationMessage() {
    const regenerationMessage = document.getElementById('regenerationMessage');
    regenerationMessage.classList.add('show');
    
    setTimeout(() => {
        regenerationMessage.classList.remove('show');
    }, 4000);
}

function createFloatingHearts(event) {
    const heartsContainer = document.getElementById('hearts');
    const heartSymbols = ['💖', '💕', '💗', '💝', '🌹', '✨'];
    
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Posición aleatoria alrededor del click
        const x = event.clientX + (Math.random() - 0.5) * 150;
        const y = event.clientY + (Math.random() - 0.5) * 150;
        
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.animationDelay = i * 0.1 + 's';
        
        heartsContainer.appendChild(heart);
        
        // Eliminar el corazón después de la animación
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 4000);
    }
}

// Cerrar mensaje al hacer click fuera
document.addEventListener('click', (event) => {
    const messageDisplay = document.getElementById('messageDisplay');
    if (messageDisplay.classList.contains('show') && 
        !messageDisplay.contains(event.target) && 
        !event.target.closest('.petal') && 
        !event.target.closest('.inner-petal')) {
        closeMessage();
    }
});

// Inicializar todo cuando carga la página
window.addEventListener('load', () => {
    createParticles();
    createFlower();
});

// Prevenir zoom en dispositivos móviles
document.addEventListener('touchstart', function(event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
});

let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Efecto de cursor personalizado en hover
document.addEventListener('mousemove', (e) => {
    const petals = document.querySelectorAll('.petal:not(.clicked), .inner-petal:not(.clicked)');
    petals.forEach(petal => {
        const rect = petal.getBoundingClientRect();
        const petalCenterX = rect.left + rect.width / 2;
        const petalCenterY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
            Math.pow(e.clientX - petalCenterX, 2) + 
            Math.pow(e.clientY - petalCenterY, 2)
        );
        
        if (distance < 80) {
            const intensity = 1 - (distance / 80);
            petal.style.filter = `brightness(${1 + intensity * 0.3}) saturate(${1 + intensity * 0.5})`;
        } else {
            petal.style.filter = 'brightness(1) saturate(1)';
        }
    });
});