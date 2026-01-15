(function () {
  // Configuration
  const CONFIG = {
    color: "#008080", // Teal Blue
    botName: "AI Assistant",
    greeting: "Hello! How can I help you today?",
  };

  // --- STYLES ---
  // We inject CSS directly to keep it a single-file import
  const style = document.createElement("style");
  style.innerHTML = `
    .ai-widget-container {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }

    /* Floating Button */
    .ai-widget-button {
        width: 60px;
        height: 60px;
        background-color: ${CONFIG.color};
        border-radius: 50%;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        cursor: pointer;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: transform 0.3s ease;
    }
    .ai-widget-button:hover {
        transform: scale(1.05);
    }
    .ai-widget-icon {
        width: 30px;
        height: 30px;
        fill: white;
    }

    /* Chat Window */
    .ai-chat-window {
        position: absolute;
        bottom: 80px;
        right: 0;
        width: 350px;
        height: 500px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        transform: translateY(20px);
        pointer-events: none;
        transition: all 0.3s ease;
    }
    .ai-chat-window.open {
        opacity: 1;
        transform: translateY(0);
        pointer-events: all;
    }

    /* Header */
    .ai-chat-header {
        background-color: ${CONFIG.color};
        color: white;
        padding: 16px;
        font-weight: bold;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .ai-close-btn {
        cursor: pointer;
        font-size: 18px;
        background: none;
        border: none;
        color: white;
    }

    /* Messages Area */
    .ai-chat-messages {
        flex: 1;
        padding: 16px;
        overflow-y: auto;
        background-color: #f9f9f9;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .message {
        max-width: 80%;
        padding: 10px 14px;
        border-radius: 10px;
        font-size: 14px;
        line-height: 1.4;
    }
    .message.user {
        align-self: flex-end;
        background-color: ${CONFIG.color};
        color: white;
        border-bottom-right-radius: 2px;
    }
    .message.bot {
        align-self: flex-start;
        background-color: #e0e0e0;
        color: #333;
        border-bottom-left-radius: 2px;
    }

    /* Input Area */
    .ai-chat-input-area {
        padding: 12px;
        border-top: 1px solid #ddd;
        display: flex;
        gap: 8px;
        background: white;
    }
    .ai-chat-input {
        flex: 1;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 20px;
        outline: none;
    }
    .ai-send-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: ${CONFIG.color};
        font-weight: bold;
    }
  `;
  document.head.appendChild(style);

  // --- HTML STRUCTURE ---
  const container = document.createElement("div");
  container.className = "ai-widget-container";

  container.innerHTML = `
    <div class="ai-chat-window" id="aiChatWindow">
        <div class="ai-chat-header">
            <span>${CONFIG.botName}</span>
            <button class="ai-close-btn" id="aiCloseBtn">&times;</button>
        </div>
        <div class="ai-chat-messages" id="aiChatMessages">
            <div class="message bot">${CONFIG.greeting}</div>
        </div>
        <div class="ai-chat-input-area">
            <input type="text" class="ai-chat-input" id="aiChatInput" placeholder="Type a message..." />
            <button class="ai-send-btn" id="aiSendBtn">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="${CONFIG.color}">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
                </svg>
            </button>
        </div>
    </div>
    
    <div class="ai-widget-button" id="aiWidgetBtn">
        <svg class="ai-widget-icon" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"></path>
        </svg>
    </div>
  `;
  document.body.appendChild(container);

  // --- LOGIC ---
  const chatWindow = document.getElementById("aiChatWindow");
  const widgetBtn = document.getElementById("aiWidgetBtn");
  const closeBtn = document.getElementById("aiCloseBtn");
  const input = document.getElementById("aiChatInput");
  const sendBtn = document.getElementById("aiSendBtn");
  const messagesContainer = document.getElementById("aiChatMessages");

  // Toggle Window
  function toggleChat() {
    chatWindow.classList.toggle("open");
    if (chatWindow.classList.contains("open")) {
        input.focus();
    }
  }

  widgetBtn.addEventListener("click", toggleChat);
  closeBtn.addEventListener("click", toggleChat);

  // Add Message to DOM
  function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Handle Sending
  function handleSend() {
    const text = input.value.trim();
    if (!text) return;

    // 1. Add User Message
    addMessage(text, "user");
    input.value = "";

    // 2. Simulate AI Processing (Loading state could go here)
    setTimeout(() => {
        // 3. Add Dummy AI Response
        addMessage("I am a dummy AI. I received: " + text, "bot");
    }, 1000);
  }

  sendBtn.addEventListener("click", handleSend);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSend();
  });

})();