class Renderer {
  constructor() {
    this.container = document.getElementById("game");
    this.typewriterTimer = null;
    this.isTyping = false;
    this.currentCallback = null;
  }

  clear() {
    if (this.typewriterTimer) clearInterval(this.typewriterTimer);
    this.isTyping = false;
    this.container.innerHTML = "";
  }

  // ============================================
  // Title Screen
  // ============================================
  showTitle(onStart) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = "screen title-screen";
    screen.innerHTML = `
      <div class="pixel-border title-box">
        <div class="title-pixel-art">${this.getTitleArt()}</div>
        <h1 class="title-text">じんせい<br>シミュレーション</h1>
        <p class="title-sub">〜 統計で読み解く、あなただけの物語 〜</p>
        <div class="title-info">
          <span class="blink">▶</span> 日本の実際の統計データに基づいた人生体験
        </div>
        <button class="pixel-btn start-btn" id="startBtn">
          <span class="btn-text">はじめる</span>
        </button>
        <p class="title-hint">※ 毎回違う人生が待っています</p>
      </div>
    `;
    this.container.appendChild(screen);
    document.getElementById("startBtn").addEventListener("click", onStart);
  }

  // ============================================
  // Birth Screen
  // ============================================
  showBirth(birthInfo, onContinue) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = "screen birth-screen";

    const genderIcon = birthInfo.gender === "男の子" ? this.getBoyPixelArt() : this.getGirlPixelArt();

    screen.innerHTML = `
      <div class="pixel-border birth-box">
        <div class="birth-header">
          <span class="sparkle">★</span> 新しい命が誕生しました <span class="sparkle">★</span>
        </div>
        <div class="birth-icon">${genderIcon}</div>
        <div class="birth-details" id="birthDetails"></div>
        <button class="pixel-btn" id="birthContinue" style="display:none">
          <span class="btn-text">人生をはじめる</span>
        </button>
      </div>
    `;
    this.container.appendChild(screen);

    const details = [
      `${birthInfo.gender}が生まれた！`,
      `生まれた場所: ${birthInfo.birthplace}（${birthInfo.regionType}）`,
      `家庭の経済力: ${birthInfo.familyWealth}`,
      `親の仕事: ${birthInfo.parentJob}`,
      `きょうだい: ${birthInfo.siblings === 0 ? "一人っ子" : birthInfo.siblings + "人きょうだい"}`,
      `才能の芽: ${birthInfo.talentLabel}`,
    ];

    this.typewriterSequence("birthDetails", details, () => {
      const btn = document.getElementById("birthContinue");
      btn.style.display = "block";
      btn.classList.add("fade-in");
      btn.addEventListener("click", onContinue);
    });
  }

  // ============================================
  // Event Screen (Choice)
  // ============================================
  showEvent(eventData, onChoice) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = `screen event-screen theme-${eventData.lifeStage.theme}`;

    const stageIcon = this.getStageIcon(eventData.lifeStage.theme);

    screen.innerHTML = `
      <div class="event-header pixel-border-thin">
        <span class="age-display">${stageIcon} ${eventData.age}歳</span>
        <span class="stage-name">${eventData.lifeStage.name}</span>
      </div>
      ${this.renderStats(eventData.stats)}
      <div class="pixel-border event-box">
        <div class="event-text" id="eventText"></div>
        <div class="event-desc" id="eventDesc"></div>
        <div class="choices-container" id="choices" style="display:none"></div>
      </div>
      <div class="progress-bar">
        ${this.renderProgress(eventData.progress)}
      </div>
    `;
    this.container.appendChild(screen);

    this.typewriterText("eventText", eventData.text, () => {
      if (eventData.description) {
        this.typewriterText("eventDesc", eventData.description, () => {
          this.showChoices(eventData.choices, onChoice);
        }, 30);
      } else {
        this.showChoices(eventData.choices, onChoice);
      }
    });
  }

  showChoices(choices, onChoice) {
    const container = document.getElementById("choices");
    container.style.display = "flex";
    container.classList.add("fade-in");

    choices.forEach((choice, i) => {
      const btn = document.createElement("button");
      btn.className = "pixel-btn choice-btn";
      btn.innerHTML = `<span class="choice-marker">${i === 0 ? "A" : "B"}</span> ${choice.label}`;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
        btn.classList.add("selected");
        setTimeout(() => onChoice(i), 300);
      });
      container.appendChild(btn);
    });
  }

  // ============================================
  // Random Event Screen
  // ============================================
  showRandomEvent(eventData, onContinue) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = `screen event-screen theme-${eventData.lifeStage.theme}`;

    screen.innerHTML = `
      <div class="event-header pixel-border-thin">
        <span class="age-display">${this.getStageIcon(eventData.lifeStage.theme)} ${eventData.age}歳</span>
        <span class="stage-name">${eventData.lifeStage.name}</span>
      </div>
      ${this.renderStats(eventData.stats)}
      <div class="pixel-border event-box random-event ${eventData.rare ? "rare-event" : ""}">
        <div class="random-label">${eventData.rare ? "★ レアイベント ★" : "突発イベント！"}</div>
        <div class="event-text" id="eventText"></div>
        <button class="pixel-btn" id="randomContinue" style="display:none">
          <span class="btn-text">続ける</span>
        </button>
      </div>
      <div class="progress-bar">
        ${this.renderProgress(eventData.progress)}
      </div>
    `;
    this.container.appendChild(screen);

    if (eventData.rare) {
      this.playRareEffect();
    }

    this.typewriterText("eventText", eventData.text, () => {
      const btn = document.getElementById("randomContinue");
      btn.style.display = "block";
      btn.classList.add("fade-in");
      btn.addEventListener("click", onContinue);
    });
  }

  // ============================================
  // Outcome Screen
  // ============================================
  showOutcome(outcomeData, onContinue) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = "screen outcome-screen";

    const effectsHtml = this.renderEffects(outcomeData.effects);

    screen.innerHTML = `
      <div class="pixel-border outcome-box ${outcomeData.rare ? "rare-event" : ""}">
        ${outcomeData.rare ? '<div class="rare-banner">★ RARE ★</div>' : ""}
        <div class="outcome-text" id="outcomeText"></div>
        <div class="effects-display" id="effects" style="display:none">${effectsHtml}</div>
        ${this.renderStats(outcomeData.stats)}
        <button class="pixel-btn" id="outcomeContinue" style="display:none">
          <span class="btn-text">次へ</span>
        </button>
      </div>
    `;
    this.container.appendChild(screen);

    if (outcomeData.rare) {
      this.playRareEffect();
    }

    this.typewriterText("outcomeText", outcomeData.text, () => {
      const effects = document.getElementById("effects");
      effects.style.display = "block";
      effects.classList.add("fade-in");

      setTimeout(() => {
        const btn = document.getElementById("outcomeContinue");
        btn.style.display = "block";
        btn.classList.add("fade-in");
        btn.addEventListener("click", onContinue);
      }, 500);
    });
  }

  // ============================================
  // Summary Screen
  // ============================================
  showSummary(summary, onReplay, onShare) {
    this.clear();
    const screen = document.createElement("div");
    screen.className = "screen summary-screen";

    const stars = Math.ceil(summary.stats.wealth / 20);
    const starStr = "★".repeat(stars) + "☆".repeat(5 - stars);

    const highlightsHtml = summary.highlights.length > 0
      ? summary.highlights.map(h => `<div class="highlight-item">● ${h}</div>`).join("")
      : '<div class="highlight-item">● 平凡だけど温かい人生だった</div>';

    screen.innerHTML = `
      <div class="pixel-border summary-box">
        ${summary.rarity ? `<div class="rare-banner rarity-${summary.rareEvents}">${summary.rarity}！</div>` : ""}
        <h2 class="summary-title">人生の通知表</h2>
        <div class="summary-type">${summary.lifeType}</div>

        <div class="summary-card" id="shareCard">
          <div class="summary-basic">
            <div class="summary-row"><span class="summary-icon">👤</span> ${summary.birthplace}生まれ・${summary.gender}</div>
            <div class="summary-row"><span class="summary-icon">🎓</span> ${summary.education}</div>
            <div class="summary-row"><span class="summary-icon">💼</span> ${summary.job || "無職"}</div>
            <div class="summary-row"><span class="summary-icon">💑</span> ${summary.partner} ${summary.children > 0 ? `・子供${summary.children}人` : ""}</div>
            <div class="summary-row"><span class="summary-icon">💰</span> 資産レベル: ${starStr}</div>
          </div>

          <div class="summary-stats">
            <div class="stat-final">幸福度 <span class="stat-val">${summary.stats.happiness}</span>/100</div>
            <div class="stat-final">健康度 <span class="stat-val">${summary.stats.health}</span>/100</div>
            <div class="stat-final">知力 <span class="stat-val">${summary.stats.intelligence}</span>/100</div>
            <div class="stat-final">人脈 <span class="stat-val">${summary.stats.social}</span>/100</div>
          </div>

          <div class="summary-highlights">
            <div class="highlights-title">人生のハイライト</div>
            ${highlightsHtml}
          </div>

          <div class="summary-age">享年 ${summary.age}歳</div>
          <div class="summary-tag">#人生シミュレーション</div>
        </div>

        <div class="summary-whatif">${summary.whatIf}</div>

        <div class="summary-actions">
          <button class="pixel-btn share-btn" id="shareBtn">
            <span class="btn-text">結果をシェア</span>
          </button>
          <button class="pixel-btn replay-btn" id="replayBtn">
            <span class="btn-text">もう一度生まれ変わる</span>
          </button>
        </div>
      </div>
    `;
    this.container.appendChild(screen);

    document.getElementById("replayBtn").addEventListener("click", onReplay);
    document.getElementById("shareBtn").addEventListener("click", onShare);
  }

  // ============================================
  // UI Helpers
  // ============================================
  renderStats(stats) {
    const statConfig = [
      { key: "happiness", label: "幸福", color: "#f7d354" },
      { key: "wealth", label: "資産", color: "#5dca5d" },
      { key: "health", label: "健康", color: "#f75454" },
      { key: "intelligence", label: "知力", color: "#549ef7" },
      { key: "social", label: "人脈", color: "#d454f7" },
    ];

    const bars = statConfig.map(s => {
      const val = Math.max(0, Math.min(100, stats[s.key]));
      const filled = Math.round(val / 10);
      const bar = "■".repeat(filled) + "□".repeat(10 - filled);
      return `<div class="stat-row"><span class="stat-label">${s.label}</span><span class="stat-bar" style="color:${s.color}">${bar}</span><span class="stat-num">${val}</span></div>`;
    }).join("");

    return `<div class="stats-panel">${bars}</div>`;
  }

  renderEffects(effects) {
    const labels = {
      happiness: "幸福", wealth: "資産", health: "健康",
      intelligence: "知力", social: "人脈", ambition: "野心",
    };

    return Object.entries(effects)
      .filter(([_, val]) => val !== 0)
      .map(([key, val]) => {
        const cls = val > 0 ? "effect-up" : "effect-down";
        const sign = val > 0 ? "+" : "";
        return `<span class="${cls}">${labels[key] || key} ${sign}${val}</span>`;
      }).join(" ");
  }

  renderProgress(progress) {
    const total = 9;
    const filled = Math.round(progress * total);
    const dots = Array.from({ length: total }, (_, i) =>
      i < filled ? '<span class="dot filled">●</span>' : '<span class="dot">○</span>'
    ).join(" ");
    return dots;
  }

  // ============================================
  // Typewriter Effects
  // ============================================
  typewriterText(elementId, text, callback, speed = 40) {
    const el = document.getElementById(elementId);
    if (!el) { if (callback) callback(); return; }

    this.isTyping = true;
    let i = 0;
    el.textContent = "";

    // Click to skip
    const skipHandler = () => {
      if (this.isTyping) {
        clearInterval(this.typewriterTimer);
        el.textContent = text;
        this.isTyping = false;
        el.removeEventListener("click", skipHandler);
        this.container.removeEventListener("click", skipHandler);
        if (callback) callback();
      }
    };
    this.container.addEventListener("click", skipHandler, { once: true });

    this.typewriterTimer = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(this.typewriterTimer);
        this.isTyping = false;
        this.container.removeEventListener("click", skipHandler);
        if (callback) callback();
      }
    }, speed);
  }

  typewriterSequence(elementId, lines, callback, speed = 35) {
    const el = document.getElementById(elementId);
    if (!el) { if (callback) callback(); return; }

    let lineIndex = 0;

    const skipAll = () => {
      el.innerHTML = lines.map(l => `<div class="birth-line">${l}</div>`).join("");
      lineIndex = lines.length;
      this.container.removeEventListener("click", skipAll);
      if (callback) callback();
    };
    this.container.addEventListener("click", skipAll, { once: true });

    const nextLine = () => {
      if (lineIndex >= lines.length) {
        this.container.removeEventListener("click", skipAll);
        if (callback) callback();
        return;
      }

      const line = lines[lineIndex];
      const lineEl = document.createElement("div");
      lineEl.className = "birth-line";
      el.appendChild(lineEl);

      let charIndex = 0;
      this.typewriterTimer = setInterval(() => {
        if (charIndex < line.length) {
          lineEl.textContent += line[charIndex];
          charIndex++;
        } else {
          clearInterval(this.typewriterTimer);
          lineIndex++;
          setTimeout(nextLine, 300);
        }
      }, speed);
    };

    nextLine();
  }

  // ============================================
  // Visual Effects
  // ============================================
  playRareEffect() {
    const flash = document.createElement("div");
    flash.className = "rare-flash";
    this.container.appendChild(flash);
    setTimeout(() => flash.remove(), 1000);
  }

  // ============================================
  // Pixel Art (CSS-based)
  // ============================================
  getTitleArt() {
    return `<div class="pixel-art title-art">
      <div class="pixel-house"></div>
    </div>`;
  }

  getBoyPixelArt() {
    return '<div class="pixel-char pixel-boy"></div>';
  }

  getGirlPixelArt() {
    return '<div class="pixel-char pixel-girl"></div>';
  }

  getStageIcon(theme) {
    const icons = {
      infant: "🍼",
      elementary: "🎒",
      middle: "📚",
      high: "🏫",
      young: "💼",
      adult: "🏠",
      middle_age: "📊",
      elderly: "🌅",
    };
    return icons[theme] || "●";
  }
}
