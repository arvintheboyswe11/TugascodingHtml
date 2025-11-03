document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const heroTitle = document.querySelector('.hero h1');

function glitchText(element, originalText) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+=-';
    let iterations = 0;
    
    const interval = setInterval(() => {
        element.innerText = element.innerText.split('')
            .map((char, index) => {
                if(index < iterations) {
                    return originalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');

        if(iterations >= originalText.length){ 
            clearInterval(interval);
        }
        
        iterations += 1 / 3; 
    }, 50);
}


glitchText(heroTitle, heroTitle.textContent);
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); 
        const targetId = this.getAttribute('href');
        
        
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector('#characters').scrollIntoView({
             behavior: 'smooth'
        });
    });
}

