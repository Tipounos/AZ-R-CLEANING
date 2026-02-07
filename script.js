// MENU MOBILE
const burgerBtn = document.getElementById('burger-btn');
const navList = document.getElementById('nav-list');
burgerBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// FADE-IN ON SCROLL
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });
fadeElements.forEach(el => observer.observe(el));

// FAQ ACCORDION
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        item.classList.toggle('active');
    });
});

// SIMULATEUR
const rangeInput = document.getElementById('surface-range');
const displaySpan = document.getElementById('surface-display');
rangeInput.addEventListener('input', (e) => {
    displaySpan.innerText = e.target.value;
});

let priceChart = null;

function calculerDevis() {
    const prixBase = parseFloat(document.getElementById('service-type').value);
    const surface = parseInt(document.getElementById('surface-range').value);
    const coeffFreq = parseFloat(document.getElementById('frequence').value);
    
    let extras = 0;
    document.querySelectorAll('input[type="checkbox"]:checked').forEach(chk => {
        extras += parseFloat(chk.value);
    });
    
    let total = (prixBase + extras) * surface * coeffFreq;
    
    document.getElementById('resultat').style.display = 'block';
    document.getElementById('prix-final').innerText = Math.round(total);

    // Détruire le graphique précédent s'il existe
    if (priceChart) {
        priceChart.destroy();
    }

    // Créer nouveau graphique
    const ctx = document.getElementById('price-chart').getContext('2d');
    const baseAmount = prixBase * surface;
    const extrasAmount = extras * surface;
    const discount = baseAmount * (1 - coeffFreq);
    
    priceChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Base', 'Options', 'Réduction'],
            datasets: [{
                data: [baseAmount, extrasAmount, discount],
                backgroundColor: ['#007BFF', '#28A745', '#FFC107']
            }]
        },
        options: { 
            responsive: true,
            maintainAspectRatio: false,
            plugins: { 
                legend: { 
                    display: true,
                    position: 'bottom'
                } 
            } 
        }
    });
}

// Fermer le menu mobile lors du clic sur un lien
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// Text typewritter effect 
const dynamicText  = document.querySelector(".main-title")
const words = ["Nettoyage Professionnel à Creil & Oise"];
let wordIndex = 0;
let characterIndex = 1;
let isDeleting = false;

const typeEffect = () => {
    const currentWord = words[wordIndex]
    const currentCharacter = currentWord.substring(0, characterIndex);
    dynamicText.textContent = currentCharacter
    dynamicText.classList.add("stop-blinking")

    if (!isDeleting && characterIndex < currentWord.length) {
        characterIndex ++
        setTimeout(typeEffect, 75)
    } else if (isDeleting && characterIndex > 0) {
        characterIndex --
        setTimeout(typeEffect, 100)
    } else {
        isDeleting = !isDeleting;
        dynamicText.classList.remove("stop-blinking")
        wordIndex = !isDeleting ? (wordIndex + 1) % words.length : wordIndex
        setTimeout(typeEffect, 100)
    }
}

if (window.matchMedia("(min-width: 700px)").matches) {
    typeEffect()
} else {
    dynamicText.textContent = words[0]
}

