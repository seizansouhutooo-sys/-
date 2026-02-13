class ShareManager {
  generateShareText(summary) {
    const stars = Math.ceil(summary.stats.happiness / 20);
    const happinessStars = "★".repeat(stars) + "☆".repeat(5 - stars);

    let text = `【人生シミュレーション結果】\n`;
    text += `\n`;
    text += `${summary.lifeType}\n`;
    text += `\n`;
    text += `👤 ${summary.birthplace}生まれ・${summary.gender}\n`;
    text += `🎓 ${summary.education}\n`;
    text += `💼 ${summary.job || "無職"}\n`;
    text += `💑 ${summary.partner}${summary.children > 0 ? `・子供${summary.children}人` : ""}\n`;
    text += `😊 幸福度: ${happinessStars}\n`;
    text += `享年${summary.age}歳\n`;

    if (summary.rarity) {
      text += `\n🌟 ${summary.rarity}！\n`;
    }

    if (summary.highlights.length > 0) {
      text += `\nハイライト: ${summary.highlights[0]}\n`;
    }

    text += `\n#人生シミュレーション`;
    return text;
  }

  shareToTwitter(summary) {
    const text = this.generateShareText(summary);
    const url = encodeURIComponent(window.location.href);
    const encoded = encodeURIComponent(text);
    window.open(
      `https://twitter.com/intent/tweet?text=${encoded}&url=${url}`,
      "_blank",
      "width=550,height=420"
    );
  }

  async copyToClipboard(summary) {
    const text = this.generateShareText(summary);
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    }
  }

  generateShareCard(summary) {
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 400;
    const ctx = canvas.getContext("2d");

    // Background
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, 600, 400);

    // Border
    ctx.strokeStyle = "#e6d5a8";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 584, 384);
    ctx.strokeRect(12, 12, 576, 376);

    // Title
    ctx.fillStyle = "#e6d5a8";
    ctx.font = "bold 24px 'DotGothic16', monospace";
    ctx.textAlign = "center";
    ctx.fillText("人生シミュレーション", 300, 50);

    // Life type
    ctx.fillStyle = "#f7d354";
    ctx.font = "20px 'DotGothic16', monospace";
    ctx.fillText(summary.lifeType, 300, 85);

    // Details
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = "16px 'DotGothic16', monospace";

    const lines = [
      `👤 ${summary.birthplace}生まれ・${summary.gender}`,
      `🎓 ${summary.education}`,
      `💼 ${summary.job || "無職"}`,
      `💑 ${summary.partner}${summary.children > 0 ? ` ・子供${summary.children}人` : ""}`,
      `😊 幸福度: ${summary.stats.happiness}/100`,
      `❤ 健康度: ${summary.stats.health}/100`,
    ];

    lines.forEach((line, i) => {
      ctx.fillText(line, 40, 125 + i * 30);
    });

    // Rarity
    if (summary.rarity) {
      ctx.fillStyle = "#ff6b6b";
      ctx.font = "bold 18px 'DotGothic16', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`🌟 ${summary.rarity} 🌟`, 300, 330);
    }

    // Age
    ctx.fillStyle = "#aaaaaa";
    ctx.font = "14px 'DotGothic16', monospace";
    ctx.textAlign = "center";
    ctx.fillText(`享年${summary.age}歳`, 300, 360);

    // Tag
    ctx.fillStyle = "#666666";
    ctx.fillText("#人生シミュレーション", 300, 385);

    return canvas;
  }

  async downloadCard(summary) {
    const canvas = this.generateShareCard(summary);
    const link = document.createElement("a");
    link.download = "jinsei-simulation.png";
    link.href = canvas.toDataURL();
    link.click();
  }
}
