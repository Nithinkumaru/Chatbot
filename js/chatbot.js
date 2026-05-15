/* chatbot.js - improved clickable launcher + simple responder
   Expected HTML IDs:
   - chatbotLauncher
   - chatbotContainer
   - chatbotClose
   - chatbotMessages
   - chatbotInput
   - chatbotSend
*/

(function() {
    // Prevent double-init if script accidentally included twice
    if (window.__chatbot_loaded) return;
    window.__chatbot_loaded = true;

    // Element refs
    var launcher = document.getElementById("chatbotLauncher");
    var container = document.getElementById("chatbotContainer");
    var closeBtn = document.getElementById("chatbotClose");
    var messagesEl = document.getElementById("chatbotMessages");
    var inputEl = document.getElementById("chatbotInput");
    var sendBtn = document.getElementById("chatbotSend");

    // Basic guard
    if (!launcher || !container) {
        console.warn(
            "chatbot.js: launcher or container element missing. Make sure IDs exist: chatbotLauncher, chatbotContainer"
        );
        return;
    }

    // Force safe styles
    try {
        launcher.style.position = launcher.style.position || "fixed";
        launcher.style.right = launcher.style.right || "20px";
        launcher.style.bottom = launcher.style.bottom || "20px";
        launcher.style.width = launcher.style.width || "56px";
        launcher.style.height = launcher.style.height || "56px";
        launcher.style.display = launcher.style.display || "flex";
        launcher.style.alignItems = "center";
        launcher.style.justifyContent = "center";
        launcher.style.borderRadius = "50%";
        launcher.style.cursor = "pointer";
        launcher.style.pointerEvents = "auto";
        launcher.style.zIndex = "2147483647";

        if (typeof launcher.tabIndex !== "number" || launcher.tabIndex < 0) {
            launcher.tabIndex = 0;
        }
    } catch (e) {}

    // Ensure closed container does not block clicks
    try {
        if (!container.getAttribute("aria-hidden")) {
            container.setAttribute("aria-hidden", "true");
        }

        if (
            container.hasAttribute("aria-hidden") &&
            container.getAttribute("aria-hidden") === "true"
        ) {
            container.style.pointerEvents = "none";
        }
    } catch (e) {}

    // Helper to append a message
    function appendMessage(text, sender) {
        sender = sender || "bot";
        if (!messagesEl) return;

        var bubble = document.createElement("div");
        bubble.className = "chatbot-message " + sender;
        bubble.textContent = text;
        messagesEl.appendChild(bubble);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    // Open handler
    function openChat() {
        try {
            container.style.display = "flex";
            container.classList.add("open");
            container.setAttribute("aria-hidden", "false");
            container.style.pointerEvents = "auto";
            launcher.style.display = "none";

            if (messagesEl && !messagesEl.dataset.initialized) {
                appendMessage(
                    "Hi, I'm your portfolio assistant. Ask me about projects, skills, or experience!"
                );
                messagesEl.dataset.initialized = "true";
            }

            if (inputEl) {
                setTimeout(function() {
                    try {
                        inputEl.focus();
                    } catch (e) {}
                }, 120);
            }
        } catch (e) {}
    }

    // Close handler
    function closeChat() {
        try {
            container.style.display = "none";
            container.classList.add("open");
            container.setAttribute("aria-hidden", "true");
            container.style.pointerEvents = "none";
            launcher.style.display = "flex";

            try {
                launcher.focus();
            } catch (e) {}
        } catch (e) {}
    }

    // Toggle
    function toggleChat() {
        var hidden = container.getAttribute("aria-hidden") === "true";
        if (hidden) openChat();
        else closeChat();
    }

    function buildReply(rawText) {
        const lower = (rawText || "")
            .toLowerCase()
            .replace(/[“”"?!,.\\/;:@#\$%\^&\*\(\)\[\]\{\}\|<>]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

        if (
            lower.includes("final year") ||
            lower.includes("final-year") ||
            lower.includes("finalproject") ||
            lower.includes("final project") ||
            lower.includes("fyp") ||
            (lower.includes("final") && lower.includes("project")) ||
            (lower.includes("nithin") &&
                (lower.includes("final") ||
                    lower.includes("fyp") ||
                    lower.includes("final year") ||
                    lower.includes("final-project")))
        ) {
            return "Nithin’s final-year project is an AI-driven Honeypot Security System — built using machine learning models Flask for the backend, and automation for threat monitoring and logging.";
        }

        if (
            lower.includes("project") ||
            lower.includes("projects") ||
            lower.includes("portfolio")
        ) {
            return "You can ask me about specific projects from Nithin's portfolio (web apps, AI/ML systems, and academic projects). Which project would you like to know about?";
        }

        if (
            lower.includes("cgpa") ||
            lower.includes("gpa") ||
            (lower.includes("marks") && lower.includes("cgpa")) ||
            (lower.includes("what") && lower.includes("cgpa")) ||
            (lower.includes("nithin") && lower.includes("cgpa"))
        ) {
            return "Sorry, I don’t have that data right now. You can reach Nithin at nithinkumaru32@zohomail.in or Connect With the Contact section for more details";
        }

        if (
            lower.includes("skill") ||
            lower.includes("skills") ||
            lower.includes("technologies") ||
            lower.includes("tech stack")
        ) {
            return "Nithin's skills include frontend (HTML/CSS/JS, React), backend (Node.js, Flask), and AI/ML (Python, TensorFlow/PyTorch), plus Docker, AWS, and database work.";
        }

        if (
            lower.includes("experience") ||
            lower.includes("intern") ||
            lower.includes("worked") ||
            lower.includes("role") ||
            lower.includes("worked at")
        ) {
            return "Nithin has internship and project experience in AI/ML and web development, building production features and ML models during industry training.";
        }

        if (
            /\b(hi|hello|hey|hiya|hello there|good morning|good afternoon|good evening)\b/.test(
                lower
            )
        ) {
            return "Hello! I'm here to help you learn about Nithin — his projects, skills, and experience. Ask me anything!";
        }

        return "Sorry! I don’t have an answer for that. I’m only designed to help with details about Nithin’s skills, projects, and experience.";
    }

    function handleUserMessage() {
        if (!inputEl) return;

        var text = (inputEl.value || "").trim();
        if (!text) return;

        appendMessage(text, "user");
        inputEl.value = "";

        var reply = buildReply(text);
        setTimeout(function() {
            appendMessage(reply, "bot");
        }, 400);
    }

    if (!launcher.dataset.chatHandlerAttached) {
        launcher.addEventListener("click", function(e) {
            try {
                e && e.preventDefault && e.preventDefault();
            } catch (ex) {}
            toggleChat();
        });

        launcher.addEventListener("keydown", function(e) {
            if (!e) e = window.event;
            if (e.key === "Enter" || e.key === " ") {
                if (e.preventDefault) e.preventDefault();
                toggleChat();
            }
        });

        launcher.dataset.chatHandlerAttached = "1";
    }

    if (closeBtn && !closeBtn.dataset.closeAttached) {
        closeBtn.addEventListener("click", function(e) {
            try {
                e && e.preventDefault && e.preventDefault();
            } catch (ex) {}
            closeChat();
        });
        closeBtn.dataset.closeAttached = "1";
    }

    if (sendBtn && !sendBtn.dataset.sendAttached) {
        sendBtn.addEventListener("click", function(e) {
            try {
                e && e.preventDefault && e.preventDefault();
            } catch (ex) {}
            handleUserMessage();
        });
        sendBtn.dataset.sendAttached = "1";
    }

    if (inputEl && !inputEl.dataset.keyAttached) {
        inputEl.addEventListener("keydown", function(e) {
            if (!e) e = window.event;
            if (e.key === "Enter") {
                if (e.preventDefault) e.preventDefault();
                handleUserMessage();
            } else if (e.key === "Escape") {
                closeChat();
            }
        });
        inputEl.dataset.keyAttached = "1";
    }

    if (container.getAttribute("aria-hidden") === null) {
        container.setAttribute("aria-hidden", "true");
    }

    if (container.getAttribute("aria-hidden") === "true") {
        container.style.display = "none";
        container.style.pointerEvents = "none";
        launcher.style.display = "flex";
    }

    if (!messagesEl) {
        messagesEl = document.createElement("div");
        messagesEl.id = "chatbotMessages";
        container.insertBefore(messagesEl, container.firstChild || null);
    }

    if (messagesEl && !messagesEl.dataset.initialized) {
        messagesEl.dataset.initialized = "true";
    }

    console.log("chatbot.js loaded and initialized (launcher clickable).");
})();

// 🚀 Auto-open chatbot safely
window.addEventListener("load", function() {
    const launcher = document.getElementById("chatbotLauncher");

    if (!localStorage.getItem("chatbotOpened")) {
        setTimeout(function() {
            if (launcher) launcher.click();

            localStorage.setItem("chatbotOpened", "true");
        }, 900);
    }
});