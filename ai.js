(function () {
    const STORAGE_KEY = "neYapalimGames";

    // Stil kurallarını otomatik ekle (style.css'e dokunmaya gerek kalmaz)
    const style = document.createElement("style");
    style.textContent = `
        #ai-fab {
            position: fixed;
            right: 20px;
            bottom: 20px;
            z-index: 9998;
            background: #2c3e50;
            color: #fff;
            border: none;
            border-radius: 999px;
            padding: 12px 20px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
            transition: transform 0.15s ease, background 0.15s ease;
        }
        #ai-fab:hover {
            background: #1a252f;
            transform: translateY(-2px);
        }
        #ai-panel {
            position: fixed;
            right: 20px;
            bottom: 76px;
            width: 340px;
            max-width: calc(100vw - 32px);
            height: 440px;
            max-height: calc(100vh - 110px);
            background: #ffffff;
            color: #1e293b;
            border-radius: 14px;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 9999;
            border: 1px solid #e2e8f0;
            font-family: inherit;
        }
        #ai-panel[hidden] {
            display: none !important;
        }
        #ai-header {
            background: #2c3e50;
            color: #fff;
            padding: 12px 14px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-weight: 700;
            font-size: 0.95rem;
        }
        #ai-close {
            background: transparent;
            border: none;
            color: #fff;
            font-size: 1.35rem;
            line-height: 1;
            cursor: pointer;
            padding: 0 4px;
        }
        #ai-messages {
            flex: 1;
            padding: 12px;
            overflow-y: auto;
            background: #f8fafc;
            display: flex;
            flex-direction: column;
            gap: 10px;
            font-size: 0.88rem;
            line-height: 1.45;
        }
        .ai-msg {
            padding: 9px 12px;
            border-radius: 10px;
            max-width: 90%;
            word-wrap: break-word;
        }
        .ai-msg.bot {
            background: #e2e8f0;
            color: #0f172a;
            align-self: flex-start;
        }
        .ai-msg.user {
            background: #2c3e50;
            color: #fff;
            align-self: flex-end;
        }
        .ai-rec-item {
            background: #fff;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            padding: 7px 9px;
            margin-top: 6px;
        }
        .ai-rec-item strong {
            display: block;
            color: #0f172a;
        }
        .ai-rec-item small {
            color: #475569;
            display: block;
            margin-top: 2px;
        }
        #ai-form {
            display: flex;
            gap: 6px;
            padding: 10px;
            border-top: 1px solid #e2e8f0;
            background: #fff;
        }
        #ai-input {
            flex: 1;
            padding: 8px 10px;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            font-size: 0.86rem;
            outline: none;
        }
        #ai-input:focus {
            border-color: #2c3e50;
        }
        #ai-form button {
            background: #e67e22;
            color: #fff;
            border: none;
            border-radius: 8px;
            padding: 8px 14px;
            font-weight: 700;
            cursor: pointer;
            font-size: 0.86rem;
        }
        #ai-form button:hover {
            background: #d35400;
        }
    `;
    document.head.appendChild(style);

    const fab = document.getElementById("ai-fab");
    const panel = document.getElementById("ai-panel");
    const closeBtn = document.getElementById("ai-close");
    const messages = document.getElementById("ai-messages");
    const form = document.getElementById("ai-form");
    const input = document.getElementById("ai-input");

    if (!fab || !panel || !closeBtn || !messages || !form || !input) return;

    // Verileri localStorage veya GAMES dizisinden al
    function getAllItems() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            }
        } catch (e) {}
        return typeof GAMES !== "undefined" && Array.isArray(GAMES) ? GAMES : [];
    }

    function addBotMessage(htmlContent) {
        const div = document.createElement("div");
        div.className = "ai-msg bot";
        div.innerHTML = htmlContent;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function addUserMessage(text) {
        const div = document.createElement("div");
        div.className = "ai-msg user";
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    // Doğal dil analizine göre akıllı öneri motoru
    function recommend(query) {
        const q = query.toLowerCase();
        const items = getAllItems();

        if (items.length === 0) {
            return "Henüz kayıtlı oyun veya etkinlik bulunamadı.";
        }

        // Kişi sayısını yakala (örn: "4 kişi", "6 kişiyiz", "kalabalık")
        let playerCount = null;
        const numMatch = q.match(/\b(\d{1,2})\b/);
        if (numMatch) {
            playerCount = parseInt(numMatch[1], 10);
        } else if (q.includes("iki")) {
            playerCount = 2;
        } else if (q.includes("üç") || q.includes("uc")) {
            playerCount = 3;
        } else if (q.includes("dört") || q.includes("dort")) {
            playerCount = 4;
        } else if (q.includes("kalabalık") || q.includes("kalabalik") || q.includes("büyük grup")) {
            playerCount = 10;
        }

        // Tür tercihi
        const wantGame = q.includes("oyun");
        const wantEvent = q.includes("etkinlik") || q.includes("aktivite") || q.includes("dışarı") || q.includes("disari") || q.includes("gez");

        // Anahtar kelimeleri ayıkla
        const stopWords = ["bir", "ve", "ile", "için", "icin", "olan", "olsun", "istiyorum", "istiyoruz", "kişi", "kisi", "kişiyiz", "kisiyiz", "ne", "yapalım", "yapalim", "öner", "oner", "bana", "bize"];
        const keywords = q
            .replace(/[^\p{L}\p{N}\s]/gu, " ")
            .split(/\s+/)
            .filter(w => w.length > 2 && !stopWords.includes(w));

        const scored = items.map(item => {
            let score = 0;
            const reasons = [];
            const nameL = (item.n || "").toLowerCase();
            const descL = (item.d || "").toLowerCase();
            const fullText = nameL + " " + descL;

            if (playerCount !== null) {
                if (playerCount >= item.a && playerCount <= item.b) {
                    score += 5;
                    reasons.push(`${playerCount} kişiye uygun`);
                }
            }

            if (wantGame && !wantEvent && item.t === "o") {
                score += 3;
                reasons.push("Oyun kategorisinde");
            } else if (wantEvent && !wantGame && item.t === "e") {
                score += 3;
                reasons.push("Etkinlik kategorisinde");
            }

            keywords.forEach(kw => {
                if (nameL.includes(kw)) {
                    score += 4;
                    reasons.push(`"${kw}" ile eşleşti`);
                } else if (descL.includes(kw)) {
                    score += 2;
                    reasons.push(`Açıklamada "${kw}" geçiyor`);
                }
            });

            // Bağlam eşleşmeleri (sessiz/ev/dışarı/hareketli)
            if ((q.includes("evde") || q.includes("ev ")) && (fullText.includes("ev") || fullText.includes("masa") || fullText.includes("kart") || fullText.includes("kağıt") || item.t === "o")) {
                score += 1.5;
            }
            if ((q.includes("dışarı") || q.includes("disari") || q.includes("açık hava")) && (fullText.includes("dış") || fullText.includes("park") || fullText.includes("yürüyüş") || fullText.includes("piknik") || fullText.includes("gezi") || fullText.includes("mangal"))) {
                score += 2;
            }

            return { item, score, reasons: [...new Set(reasons)] };
        });

        scored.sort((a, b) => b.score - a.score || Math.random() - 0.5);
        const top = scored.filter(s => s.score > 0).slice(0, 3);
        const picks = top.length > 0 ? top : scored.slice(0, 3);

        let html = top.length > 0
            ? "İsteğini analiz ettim, en uygun öneriler:"
            : "Tam eşleşme bulamadım ama bunları deneyebilirsiniz:";

        picks.forEach(p => {
            const tur = p.item.t === "o" ? "Oyun" : "Etkinlik";
            const reasonText = p.reasons.length > 0 ? p.reasons.join(" · ") : `${tur} önerisi`;
            html += `
                <div class="ai-rec-item">
                    <strong>${p.item.n} (${tur}, ${p.item.a}-${p.item.b} kişi)</strong>
                    <small>${p.item.d}</small>
                    <small style="color:#d35400; font-weight:600;">${reasonText}</small>
                </div>
            `;
        });

        return html;
    }

    // Açılış mesajı
    addBotMessage("Merhaba! Ben <b>Ne Yapalım? AI Asistan</b>. Kaç kişi olduğunuzu ve nasıl bir ortam istediğinizi yazın; size en uygun oyun veya etkinliği hemen önereyim.<br><small>Örn: <i>4 kişiyiz, evde oynayacak oyun öner</i></small>");

    fab.addEventListener("click", () => {
        panel.hidden = !panel.hidden;
        if (!panel.hidden) input.focus();
    });

    closeBtn.addEventListener("click", () => {
        panel.hidden = true;
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        addUserMessage(text);
        input.value = "";

        setTimeout(() => {
            const reply = recommend(text);
            addBotMessage(reply);
        }, 250);
    });
})();