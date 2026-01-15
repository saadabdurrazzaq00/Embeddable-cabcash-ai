(function () {
  // --- 1. CONFIGURATION (TAXI MVP CONTEXT) ---
  const CONFIG = {
    // Branding
    primaryColor: "#FDB913", // Gold
    secondaryColor: "#1a1a1a", // Charcoal
    
    // Identity
    botName: "CABCASH Dispatch",
    description: "AI-Powered Taxi Booking & Negotiation",
    
    // Image Handling
    // Make sure 'cabcash-logo.png' is in the EXACT same folder as your HTML file.
    logoUrl: "https://res.cloudinary.com/doxjenrtd/image/upload/v1768479472/cabcash-logo_haxqwt.png", 
    
    // Fallback image in case the local file isn't found
    fallbackUrl: "https://placehold.co/200x200/FDB913/1a1a1a?text=CAB", 

    // Chat
    greeting: "Hello! I am your AI Dispatcher. I can negotiate prices and book your ride instantly. Where are you heading today?",
    
    // Profile Page Capabilities (Based on your MVP)
    capabilities: [
        "Dynamic Price Negotiation",
        "Instant Route Calculation",
        "24/7 AI Availability",
        "No Personal Data Storage",
        "Direct Email Confirmation"
    ]
  };

  // --- 2. LOAD PREMIUM FONTS ---
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600&family=Orbitron:wght@700;900&family=Rajdhani:wght@400;600&display=swap';
  fontLink.rel = 'stylesheet';
  document.head.appendChild(fontLink);

  // --- 3. CSS STYLES (Gold/Dark Theme) ---
  const style = document.createElement("style");
  style.innerHTML = `
    .ai-widget-container {
        /* Local Scoped Variables */
        --gold: #FDB913;
        --gold-dark: #E6A100;
        --silver: #D1D3D4;
        --bg-dark: rgba(26, 26, 26, 0.95);
        --gradient-gold: linear-gradient(135deg, #FDB913 0%, #E6A100 100%);
        --shadow-heavy: 0 25px 50px rgba(0, 0, 0, 0.5);
        --glow: 0 0 20px rgba(253, 185, 19, 0.4);
        
        position: fixed;
        bottom: 30px;
        right: 30px;
        z-index: 99999;
        font-family: 'Montserrat', sans-serif;
    }

    /* --- Floating Launcher Button --- */
    .ai-widget-button {
        width: 75px;
        height: 75px;
        border-radius: 50%;
        background: var(--gradient-gold);
        box-shadow: 0 10px 30px rgba(253, 185, 19, 0.3);
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        position: relative;
        z-index: 2;
        border: 3px solid rgba(255,255,255,0.2);
        animation: pulse 3s infinite;
    }
    .ai-widget-button:hover { transform: translateY(-5px) scale(1.05); }
    
    .ai-widget-logo { 
        width: 100%; 
        height: 100%; 
        object-fit: cover; 
        border-radius: 50%; 
    }

    /* --- Window Container (Glassmorphism) --- */
    .ai-window-container {
        position: absolute;
        bottom: 95px;
        right: 0;
        width: 380px;
        height: 600px;
        background: var(--bg-dark);
        backdrop-filter: blur(15px);
        border-radius: 20px;
        border: 1px solid rgba(253, 185, 19, 0.2);
        box-shadow: var(--shadow-heavy);
        overflow: hidden;
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        transform-origin: bottom right;
        pointer-events: none;
        transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        display: flex;
    }

    .ai-window-container.open {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: all;
    }

    /* Gold Status Bar */
    .ai-window-container::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0; height: 5px;
        background: var(--gradient-gold);
        box-shadow: var(--glow);
        z-index: 10;
    }

    /* --- Sliding Pages Logic --- */
    .ai-page {
        min-width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    /* When profile is active, slide both pages to the left */
    .ai-window-container.show-profile .ai-page {
        transform: translateX(-100%);
    }

    /* --- CHAT PAGE UI --- */
    .ai-chat-header {
        background: linear-gradient(180deg, rgba(40,40,40,0.8) 0%, transparent 100%);
        padding: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid rgba(253, 185, 19, 0.1);
    }
    
    .header-info { 
        cursor: pointer; 
        display: flex; 
        align-items: center; 
        gap: 12px; 
    }
    
    .mini-avatar { 
        width: 40px; 
        height: 40px; 
        border-radius: 50%; 
        border: 2px solid var(--gold); 
        object-fit: cover; 
        background: #000;
    }
    
    .header-text { display: flex; flex-direction: column; }
    
    .ai-chat-title {
        font-family: 'Orbitron', sans-serif;
        font-weight: 700;
        color: var(--gold);
        font-size: 16px;
        letter-spacing: 1px;
    }
    
    .ai-status-text {
        font-size: 11px;
        color: #888;
        font-family: 'Rajdhani', sans-serif;
        font-weight: 600;
        text-transform: uppercase;
    }
    .ai-status-text::before {
        content: '●'; color: #10b981; margin-right: 4px;
    }

    .ai-close-btn { background: none; border: none; color: var(--silver); font-size: 28px; cursor: pointer; line-height: 1; }
    .ai-close-btn:hover { color: var(--gold); }

    .ai-chat-messages {
        flex: 1;
        padding: 20px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 15px;
        scrollbar-width: thin;
        scrollbar-color: var(--gold-dark) transparent;
    }
    
    .message {
        max-width: 85%;
        padding: 14px 18px;
        border-radius: 12px;
        font-size: 14px;
        font-family: 'Rajdhani', sans-serif;
        line-height: 1.5;
        position: relative;
    }
    .message.user { 
        align-self: flex-end; 
        background: var(--gradient-gold); 
        color: #1a1a1a; 
        font-weight: 700; 
        border-bottom-right-radius: 2px;
        box-shadow: 0 5px 15px rgba(253, 185, 19, 0.15);
    }
    .message.bot { 
        align-self: flex-start; 
        background: rgba(50,50,50,0.6); 
        color: var(--silver); 
        border: 1px solid rgba(255,255,255,0.1); 
        border-bottom-left-radius: 2px; 
    }

    .ai-chat-input-area {
        padding: 15px;
        border-top: 1px solid rgba(253, 185, 19, 0.1);
        display: flex;
        gap: 10px;
        background: rgba(20, 20, 20, 0.8);
    }
    .ai-chat-input {
        flex: 1; 
        padding: 12px 20px; 
        border-radius: 25px; 
        border: 1px solid rgba(255,255,255,0.1);
        background: rgba(0,0,0,0.4); 
        color: var(--silver); 
        outline: none;
        font-family: 'Montserrat', sans-serif;
        transition: border 0.3s;
    }
    .ai-chat-input:focus { border-color: var(--gold); }
    .ai-send-btn { background: none; border: none; color: var(--gold); cursor: pointer; transition: transform 0.2s; }
    .ai-send-btn:hover { transform: scale(1.1); }

    /* --- PROFILE PAGE UI --- */
    .ai-profile-header {
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
    }
    .ai-back-btn {
        background: none; border: none; color: var(--gold); font-size: 16px; cursor: pointer; display: flex; align-items: center;
        font-family: 'Orbitron', sans-serif; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
    }
    .ai-back-btn svg { margin-right: 8px; fill: var(--gold); width: 20px; height: 20px; }

    .ai-profile-body {
        flex: 1;
        padding: 0 25px 25px;
        overflow-y: auto;
        text-align: center;
    }

    .profile-pic-large {
        width: 110px; height: 110px;
        border-radius: 50%;
        margin: 0 auto 20px;
        border: 3px solid var(--gold);
        box-shadow: 0 0 30px rgba(253, 185, 19, 0.15);
        padding: 3px;
        background: #000;
    }
    .profile-pic-large img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }

    .profile-name {
        font-family: 'Orbitron', sans-serif;
        font-size: 22px;
        color: var(--gold);
        margin-bottom: 5px;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    .profile-desc {
        font-family: 'Rajdhani', sans-serif;
        color: #999;
        font-size: 16px;
        margin-bottom: 30px;
        padding-bottom: 20px;
        border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .capabilities-title {
        text-align: left;
        font-family: 'Orbitron', sans-serif;
        font-size: 12px;
        color: var(--silver);
        margin-bottom: 15px;
        text-transform: uppercase;
        letter-spacing: 1px;
        opacity: 0.7;
    }

    .capabilities-list {
        text-align: left;
        background: rgba(0,0,0,0.2);
        border-radius: 15px;
        padding: 5px 20px;
        border: 1px solid rgba(253, 185, 19, 0.1);
    }
    
    .cap-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px 0;
        border-bottom: 1px solid rgba(255,255,255,0.05);
        color: var(--silver);
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
    }
    .cap-item:last-child { border-bottom: none; }
    
    .cap-icon {
        color: #1a1a1a;
        background: var(--gold);
        width: 24px; height: 24px;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        font-size: 14px;
        font-weight: bold;
        box-shadow: 0 0 10px rgba(253, 185, 19, 0.3);
    }

    @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(253, 185, 19, 0.4); }
        70% { box-shadow: 0 0 0 15px rgba(253, 185, 19, 0); }
        100% { box-shadow: 0 0 0 0 rgba(253, 185, 19, 0); }
    }
  `;
  document.head.appendChild(style);

  // --- 4. HTML STRUCTURE ---
  const container = document.createElement("div");
  container.className = "ai-widget-container";

  // Helper to generate the capabilities list
  const capabilitiesHTML = CONFIG.capabilities.map(cap => `
    <div class="cap-item">
        <div class="cap-icon">✓</div>
        <span>${cap}</span>
    </div>
  `).join('');

  // IMPORTANT: The img onerror handler helps if your local path is wrong
  container.innerHTML = `
    <div class="ai-window-container" id="aiWindow">
        
        <div class="ai-page" id="chatPage">
            <div class="ai-chat-header">
                <div class="header-info" id="toProfileBtn">
                    <img src="${CONFIG.logoUrl}" 
                         class="mini-avatar" 
                         alt="Bot" 
                         onerror="this.src='${CONFIG.fallbackUrl}'">
                    <div class="header-text">
                        <span class="ai-chat-title">${CONFIG.botName}</span>
                        <span class="ai-status-text">Online</span>
                    </div>
                </div>
                <button class="ai-close-btn" id="aiCloseBtn">&times;</button>
            </div>
            
            <div class="ai-chat-messages" id="aiChatMessages">
                <div class="message bot">${CONFIG.greeting}</div>
            </div>
            
            <div class="ai-chat-input-area">
                <input type="text" class="ai-chat-input" id="aiChatInput" placeholder="Enter pickup location..." />
                <button class="ai-send-btn" id="aiSendBtn">
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path></svg>
                </button>
            </div>
        </div>

        <div class="ai-page" id="profilePage">
            <div class="ai-profile-header">
                <button class="ai-back-btn" id="backToChatBtn">
                    <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"></path></svg>
                    Back to Chat
                </button>
            </div>
            <div class="ai-profile-body">
                <div class="profile-pic-large">
                    <img src="${CONFIG.logoUrl}" 
                         alt="CABCASH"
                         onerror="this.src='${CONFIG.fallbackUrl}'">
                </div>
                <div class="profile-name">${CONFIG.botName}</div>
                <div class="profile-desc">${CONFIG.description}</div>
                
                <div class="capabilities-title">System Capabilities</div>
                <div class="capabilities-list">
                    ${capabilitiesHTML}
                </div>
            </div>
        </div>

    </div>
    
    <div class="ai-widget-button" id="aiWidgetBtn">
        <img src="${CONFIG.logoUrl}" 
             class="ai-widget-logo" 
             alt="Open Chat"
             onerror="this.src='${CONFIG.fallbackUrl}'">
    </div>
  `;
  document.body.appendChild(container);

  // --- 5. LOGIC & INTERACTION ---
  const aiWindow = document.getElementById("aiWindow");
  const widgetBtn = document.getElementById("aiWidgetBtn");
  const closeBtn = document.getElementById("aiCloseBtn");
  const toProfileBtn = document.getElementById("toProfileBtn");
  const backToChatBtn = document.getElementById("backToChatBtn");
  
  const input = document.getElementById("aiChatInput");
  const sendBtn = document.getElementById("aiSendBtn");
  const messagesContainer = document.getElementById("aiChatMessages");

  // Open/Close Widget
  function toggleWidget() {
    aiWindow.classList.toggle("open");
    if (aiWindow.classList.contains("open")) {
        input.focus();
        widgetBtn.style.animation = "none"; // Stop pulsing when open
    } else {
        widgetBtn.style.animation = "pulse 3s infinite";
        // Reset to chat view when closed
        setTimeout(() => aiWindow.classList.remove("show-profile"), 300);
    }
  }

  // Navigation: Chat <-> Profile
  function showProfile() {
    aiWindow.classList.add("show-profile");
  }
  function hideProfile() {
    aiWindow.classList.remove("show-profile");
  }

  // Listeners
  widgetBtn.addEventListener("click", toggleWidget);
  closeBtn.addEventListener("click", toggleWidget);
  toProfileBtn.addEventListener("click", showProfile);
  backToChatBtn.addEventListener("click", hideProfile);

  // Messaging Logic
  function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    
    // 1. User Message
    addMessage(text, "user");
    input.value = "";

    // 2. Simulate MVP Bot Logic (Taxi Context)
    setTimeout(() => {
        // Simple heuristic response for the MVP simulation
        let response = "I'm checking available drivers for that route...";
        
        if (text.toLowerCase().includes("price") || text.toLowerCase().includes("cost")) {
            response = "Based on current traffic and distance, the estimated fare is $15 - $18. Would you like to negotiate this?";
        } else if (text.toLowerCase().includes("book")) {
            response = "I have prepared the booking request. Please confirm your email address to receive the ticket.";
        } else {
            response = "Understood. I can calculate the route for " + text + ". How many passengers are travelling?";
        }

        addMessage(response, "bot");
    }, 800);
  }

  sendBtn.addEventListener("click", handleSend);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSend();
  });

})();
