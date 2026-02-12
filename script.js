// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .card, .feature-card, .audience-card, .tech-box').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Parallax effect for hero background
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');

    if (hero && scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    }

    lastScrollY = scrollY;
}, { passive: true });

// Add loading optimization - lazy load images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

// demo 
// ===============================
// Brand Generator Demo Function
// ===============================

// Replace the old generateBrand function in script.js
async function generateBrand() {
    console.log("1. Button Clicked!");
    alert("AI is starting!"); // This will pop up on your screen

    const input = document.getElementById("ideaInput");
    const output = document.getElementById("output");

    if (!input || !output) {
        console.error("HTML Elements missing! Check your IDs in index.html");
        return;
    }

    const idea = input.value;
    if (!idea) {
        alert("Please enter an idea first!");
        return;
    }

    // Show loading text
    output.innerHTML = "<p style='color: white;'>✨ AI is working... please wait...</p>";

    try {
        // Replace your existing fetch line with this one:
const response = await fetch('http://localhost:3000/generate-brand', { 
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idea: input.value })
});

        const data = await response.json();
        console.log("Data received:", data);

        output.innerHTML = `
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; text-align: left; color: white;">
                <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                    <img src="${data.logoUrl}" style="width: 60px; height: 60px; background: white; border-radius: 10px; padding: 5px;">
                    <div>
                        <h2 style="margin: 0;">${data.name}</h2>
                        <p style="margin: 0; opacity: 0.8;">${data.tagline}</p>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div>
                        <img src="${data.instaPostUrl}" style="width: 100%; border-radius: 10px;">
                    </div>
                    <div>
                        <ul style="padding-left: 20px;">
                            ${data.instagram_captions.map(c => `<li>${c}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;

    } catch (error) {
        console.error("Fetch Error:", error);
        output.innerHTML = "<p style='color: #ff4444;'>❌ Connection Error. Is node server.js running?</p>";
    }
}