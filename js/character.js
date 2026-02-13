class Character {
  constructor() {
    this.generate();
  }

  generate() {
    this.gender = this.weightedRandom([
      { value: "male", weight: Statistics.birth.genderRatio.male },
      { value: "female", weight: Statistics.birth.genderRatio.female },
    ]);

    this.regionType = this.weightedRandom([
      { value: "urban", weight: Statistics.birth.regionRatio.urban },
      { value: "rural", weight: Statistics.birth.regionRatio.rural },
    ]);

    const regionData = Statistics.regions[this.regionType];
    this.birthplace = regionData.areas[Math.floor(Math.random() * regionData.areas.length)];

    this.familyWealth = this.weightedRandom(
      Statistics.birth.familyWealthDistribution.map(d => ({ value: d.level, weight: d.probability }))
    );
    this.familyWealthLabel = Statistics.birth.familyWealthDistribution.find(d => d.level === this.familyWealth).label;

    this.siblings = this.weightedRandom(
      Statistics.birth.siblingDistribution.map(d => ({ value: d.count, weight: d.probability }))
    );

    this.parentJob = this.weightedRandom(
      Statistics.birth.parentJobDistribution.map(d => ({ value: d.job, weight: d.probability }))
    );

    const talent = this.weightedRandom(
      Statistics.talentTypes.map(d => ({ value: d, weight: d.probability }))
    );
    this.talentType = talent.type;
    this.talentLabel = talent.label;

    this.constitution = Math.floor(Math.random() * 40) + 60;

    this.stats = {
      happiness: 50 + Math.floor(Math.random() * 20) - 10,
      wealth: this.familyWealth * 12 + Math.floor(Math.random() * 10),
      health: this.constitution,
      intelligence: this.talentType === "academic" ? 60 + Math.floor(Math.random() * 15) : 40 + Math.floor(Math.random() * 20),
      social: this.talentType === "social" ? 60 + Math.floor(Math.random() * 15) : 40 + Math.floor(Math.random() * 20),
      ambition: 30 + Math.floor(Math.random() * 40),
    };

    this.age = 0;
    this.education = null;
    this.job = null;
    this.jobIndustry = null;
    this.partner = null;
    this.children = 0;
    this.homeOwner = false;
    this.flags = new Set();
    this.history = [];
    this.rareEvents = 0;
    this.income = 0;
  }

  weightedRandom(items) {
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;
    for (const item of items) {
      random -= item.weight;
      if (random <= 0) return item.value;
    }
    return items[items.length - 1].value;
  }

  modifyStats(effects) {
    const changes = {};
    for (const [stat, delta] of Object.entries(effects)) {
      if (this.stats[stat] !== undefined) {
        const oldVal = this.stats[stat];
        this.stats[stat] = Math.max(0, Math.min(100, this.stats[stat] + delta));
        changes[stat] = this.stats[stat] - oldVal;
      }
    }
    return changes;
  }

  addHistory(entry) {
    this.history.push({
      age: this.age,
      ...entry,
    });
  }

  hasFlag(flag) {
    return this.flags.has(flag);
  }

  addFlag(flag) {
    this.flags.add(flag);
  }

  getGenderText() {
    return this.gender === "male" ? "男の子" : "女の子";
  }

  getGenderTextAdult() {
    return this.gender === "male" ? "男性" : "女性";
  }

  getLifeStage() {
    if (this.age <= 5) return { name: "幼少期", theme: "infant" };
    if (this.age <= 12) return { name: "小学生", theme: "elementary" };
    if (this.age <= 15) return { name: "中学生", theme: "middle" };
    if (this.age <= 18) return { name: "高校生", theme: "high" };
    if (this.age <= 25) return { name: "青年期", theme: "young" };
    if (this.age <= 40) return { name: "壮年期", theme: "adult" };
    if (this.age <= 60) return { name: "中年期", theme: "middle_age" };
    return { name: "老年期", theme: "elderly" };
  }

  getSummary() {
    const highlights = this.history
      .filter(h => h.isHighlight)
      .map(h => `${h.age}歳: ${h.text}`);

    let lifeType = this.determineLifeType();

    return {
      gender: this.getGenderTextAdult(),
      birthplace: this.birthplace,
      education: this.education || "中卒",
      job: this.job || "無職",
      partner: this.partner ? "既婚" : "未婚",
      children: this.children,
      stats: { ...this.stats },
      highlights,
      lifeType,
      rareEvents: this.rareEvents,
      age: this.age,
    };
  }

  determineLifeType() {
    const s = this.stats;
    const types = [];

    if (s.wealth >= 70 && s.happiness >= 60) types.push("勝ち組人生");
    if (s.happiness >= 80) types.push("幸せいっぱいの人生");
    if (s.ambition >= 75) types.push("野心家の人生");
    if (s.social >= 75 && s.happiness >= 60) types.push("人望厚き人生");
    if (s.intelligence >= 75) types.push("知識人の人生");
    if (s.health <= 30) types.push("病と闘った人生");
    if (s.wealth <= 20 && s.happiness >= 60) types.push("清貧の人生");
    if (s.wealth >= 60 && s.happiness <= 30) types.push("孤独な成功者の人生");
    if (this.rareEvents >= 3) types.push("波乱万丈の人生");
    if (this.children >= 3) types.push("大家族の人生");
    if (s.happiness <= 30 && s.social <= 30) types.push("孤独な人生");

    const modifiers = ["安定志向の", "波乱万丈の", "堅実な", "自由奔放な", "大器晩成の", "ドラマチックな", "平凡だけど温かい", "挑戦し続けた", "マイペースな", "情熱的な"];
    const bases = ["冒険人生", "堅実人生", "人生ドラマ", "サクセスストーリー", "人生模様", "一代記", "物語", "青春と挑戦の日々"];

    if (types.length > 0) return types[Math.floor(Math.random() * types.length)];
    return modifiers[Math.floor(Math.random() * modifiers.length)] + bases[Math.floor(Math.random() * bases.length)];
  }
}
