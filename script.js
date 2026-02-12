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
// ===============================
// 1. Sentiment Analysis Logic
// ===============================

// ===============================
// 1. Smart Sentiment & Auto-Rebrand
// ===============================

function analyzeSentiment() {
    const input = document.getElementById('reviewInput').value.toLowerCase();
    const resultBox = document.getElementById('sentimentResult');

    if (!input) {
        alert("Please type a review first!");
        return;
    }

    // Show AI Thinking UI
    resultBox.innerHTML = `
        <div class="placeholder-text">
            <i class="ri-loader-4-line" style="animation: spin 1s linear infinite;"></i>
            <p>Analyzing brand perception...</p>
        </div>
    `;

    setTimeout(() => {
        let score = 0;
        const positiveWords = ['love', 'clean', 'modern', 'good', 'best', 'cool'];
        const negativeWords = ['bad', 'ugly', 'boring', 'cheap', 'old', 'hate', 'cluttered', 'slow'];

        positiveWords.forEach(word => { if(input.includes(word)) score += 1; });
        negativeWords.forEach(word => { if(input.includes(word)) score -= 1; });

        // UI Variables
        let sentiment = 'Neutral';
        let colorClass = 'neutral';
        let emoji = '😐';
        let extraAction = '';

        if (score > 0) {
            sentiment = 'Positive';
            colorClass = 'positive';
            emoji = '😍';
            extraAction = `<p style="color: #4ade80; margin-top:10px;">✨ No changes needed. Audience is happy!</p>`;
        } else if (score < 0) {
            sentiment = 'Negative';
            colorClass = 'negative';
            emoji = '🚨';
            // TRIGGER THE REBRAND ACTION
            extraAction = `
                <div class="ai-working-overlay">
                    <i class="ri-magic-line"></i>
                    <span>Negative Feedback Detected. Auto-improving Brand...</span>
                </div>
            `;
            // Call the function to actually change the logo
            triggerAutoRebrand();
        }

        // Render Result
        resultBox.innerHTML = `
            <div class="analysis-result">
                <span class="emoji-score">${emoji}</span>
                <div class="sentiment-label ${colorClass}">${sentiment}</div>
                <div class="confidence-bar">
                    <div class="confidence-fill bg-${colorClass}" style="width: ${score < 0 ? '95%' : '80%'}"></div>
                </div>
                ${extraAction}
            </div>
        `;
    }, 1500);
}

// ===============================
// 2. The Auto-Rebrand Logic
// ===============================

function triggerAutoRebrand() {
    console.log("Auto-rebranding initiated...");
    
    // 1. Find the "Output" div where the brand lives
    const outputDiv = document.getElementById('output');
    
    // Check if a brand exists first
    if (!outputDiv || outputDiv.innerHTML.trim() === "") {
        alert("Please 'Generate Brand' at the top first so I have something to fix!");
        return;
    }

    setTimeout(() => {
        // 2. Target the Logo Image inside the output
        const brandLogo = outputDiv.querySelector('img'); 
        // 3. Target the Main Card
        const brandCard = outputDiv.querySelector('div');

        if (brandCard) {
            // Add flash animation
            brandCard.classList.add('brand-update-effect');
            
            // Remove animation class after it plays so we can play it again later
            setTimeout(() => brandCard.classList.remove('brand-update-effect'), 1000);
        }

        if (brandLogo) {
            // 4. CHANGE THE LOGO (Simulating AI generation of a "Better" logo)
            // We switch from the previous logo to a "Minimalist/Premium" one
            // Using a placeholder service to generate a text-based logo on the fly
            const randomColor = "0f172a"; // Dark Slate
            brandLogo.src = `https://placehold.co/150x150/${randomColor}/FFF?text=Premium+Ver`;
            
            // Optional: Change the name color to show update
            const brandTitle = outputDiv.querySelector('h2');
            if(brandTitle) {
                brandTitle.innerText += " (v2.0)";
                brandTitle.style.color = "#4ade80"; // Turn text green
            }
        }
        
        // 5. Notify the chatbot
        const chatMsgs = document.getElementById('chatMessages');
        if(chatMsgs) {
            chatMsgs.innerHTML += `
                <div class="message bot-message" style="border: 1px solid #4ade80;">
                    <strong>System Update:</strong> I detected negative sentiment. I've automatically updated the logo to a more modern, minimal style.
                </div>
            `;
            chatMsgs.scrollTop = chatMsgs.scrollHeight;
        }

    }, 2000); // Wait 2 seconds after analysis to show the "Fix"
}

// ===============================
// 2. Chatbot Logic
// ===============================

function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    chatWindow.classList.toggle('active');
}

function handleChatKey(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const inputField = document.getElementById('chatInput');
    const messageContainer = document.getElementById('chatMessages');
    const text = inputField.value.trim();

    if (!text) return;

    // 1. Add User Message
    addMessage(text, 'user-message');
    inputField.value = '';

    // 2. Simulate AI Typing
    const loadingId = 'loading-' + Date.now();
    setTimeout(() => {
        messageContainer.innerHTML += `
            <div class="message bot-message" id="${loadingId}">
                <i class="ri-more-fill"></i>
            </div>
        `;
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }, 300);

    // 3. Generate AI Response (Simulated)
    setTimeout(() => {
        // Remove loading dots
        const loadingBubble = document.getElementById(loadingId);
        if(loadingBubble) loadingBubble.remove();

        let botResponse = "That's an interesting branding question! Our AI suggests focusing on consistency across platforms.";
        
        // Simple heuristic responses
        const lowerText = text.toLowerCase();
        if (lowerText.includes('logo')) botResponse = "For logos, keep it simple. scalable, and memorable. 70% of successful tech brands use blue or black.";
        if (lowerText.includes('color')) botResponse = "Blue represents trust, Red represents excitement, and Green represents growth. What vibe are you going for?";
        if (lowerText.includes('name')) botResponse = "A good brand name should be easy to spell, 2-3 syllables, and available as a .com domain.";
        if (lowerText.includes('price') || lowerText.includes('cost')) botResponse = "BrandCraft is free to try! Premium features start at just $9/month.";

        addMessage(botResponse, 'bot-message');
    }, 1500);
}

function addMessage(text, className) {
    const messageContainer = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerText = text;
    messageContainer.appendChild(div);
    messageContainer.scrollTop = messageContainer.scrollHeight;
}