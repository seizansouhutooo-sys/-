class Game {
  constructor() {
    this.engine = new GameEngine();
    this.renderer = new Renderer();
    this.share = new ShareManager();
    this.currentSummary = null;
  }

  init() {
    this.showTitle();
  }

  showTitle() {
    this.renderer.showTitle(() => this.startGame());
  }

  startGame() {
    const birthInfo = this.engine.startNewGame();
    this.renderer.showBirth(birthInfo, () => this.nextEvent());
  }

  nextEvent() {
    const event = this.engine.getNextEvent();

    if (!event) {
      this.showSummary();
      return;
    }

    if (event.type === "random") {
      this.renderer.showRandomEvent(event, () => {
        const outcome = this.engine.processRandomEvent();
        this.renderer.showOutcome(outcome, () => this.nextEvent());
      });
    } else {
      this.renderer.showEvent(event, (choiceIndex) => {
        const outcome = this.engine.makeChoice(choiceIndex);
        this.renderer.showOutcome(outcome, () => this.nextEvent());
      });
    }
  }

  showSummary() {
    this.currentSummary = this.engine.getSummary();
    this.renderer.showSummary(
      this.currentSummary,
      () => this.startGame(),
      () => this.handleShare()
    );
  }

  handleShare() {
    const summary = this.currentSummary;
    // Show share options
    const modal = document.createElement("div");
    modal.className = "share-modal";
    modal.innerHTML = `
      <div class="pixel-border share-modal-content">
        <h3>シェアする</h3>
        <button class="pixel-btn share-option" id="shareTwitter">𝕏 (Twitter) でシェア</button>
        <button class="pixel-btn share-option" id="shareCopy">テキストをコピー</button>
        <button class="pixel-btn share-option" id="shareImage">画像を保存</button>
        <button class="pixel-btn share-close" id="shareClose">閉じる</button>
      </div>
    `;
    document.getElementById("game").appendChild(modal);

    document.getElementById("shareTwitter").addEventListener("click", () => {
      this.share.shareToTwitter(summary);
    });

    document.getElementById("shareCopy").addEventListener("click", async () => {
      await this.share.copyToClipboard(summary);
      const btn = document.getElementById("shareCopy");
      btn.textContent = "コピーしました！";
      setTimeout(() => { btn.textContent = "テキストをコピー"; }, 2000);
    });

    document.getElementById("shareImage").addEventListener("click", () => {
      this.share.downloadCard(summary);
    });

    document.getElementById("shareClose").addEventListener("click", () => {
      modal.remove();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.remove();
    });
  }
}

// Start the game when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const game = new Game();
  game.init();
});
