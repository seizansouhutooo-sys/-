class GameEngine {
  constructor() {
    this.character = null;
    this.currentEventIndex = 0;
    this.eventsForThisGame = [];
    this.state = "title"; // title, birth, event, result, outcome, random_event, summary
    this.lifeStages = [
      { key: "infant", ageRange: [0, 5], eventCount: [1, 2] },
      { key: "elementary", ageRange: [6, 12], eventCount: [2, 3] },
      { key: "middle", ageRange: [13, 15], eventCount: [2, 3] },
      { key: "high", ageRange: [16, 18], eventCount: [3, 4] },
      { key: "young", ageRange: [19, 25], eventCount: [3, 5] },
      { key: "adult", ageRange: [26, 40], eventCount: [3, 5] },
      { key: "middle_age", ageRange: [41, 60], eventCount: [2, 4] },
      { key: "elderly", ageRange: [61, 85], eventCount: [2, 3] },
    ];
    this.totalEvents = 0;
    this.completedEvents = 0;
  }

  startNewGame() {
    this.character = new Character();
    this.currentEventIndex = 0;
    this.eventsForThisGame = [];
    this.completedEvents = 0;
    this.buildEventSequence();
    this.state = "birth";
    return this.getBirthInfo();
  }

  buildEventSequence() {
    this.eventsForThisGame = [];

    for (const stage of this.lifeStages) {
      const pool = EventPool[stage.key] || [];
      const eligible = pool.filter(e => this.checkConditions(e));
      const count = this.randomInt(stage.eventCount[0], stage.eventCount[1]);
      const selected = this.shuffleAndPick(eligible, count);

      for (const event of selected) {
        const age = this.randomInt(stage.ageRange[0], stage.ageRange[1]);
        this.eventsForThisGame.push({ ...event, assignedAge: age });
      }

      // Check for random events in this stage
      const randomEvents = EventPool.random.filter(re => {
        return re.ageRange[0] <= stage.ageRange[1] && re.ageRange[1] >= stage.ageRange[0];
      });
      for (const re of randomEvents) {
        if (Math.random() < re.probability) {
          if (re.conditions && re.conditions.hasFlag && !this.character.hasFlag(re.conditions.hasFlag)) continue;
          const age = this.randomInt(
            Math.max(re.ageRange[0], stage.ageRange[0]),
            Math.min(re.ageRange[1], stage.ageRange[1])
          );
          this.eventsForThisGame.push({ ...re, assignedAge: age, isRandom: true });
        }
      }
    }

    // Sort by age
    this.eventsForThisGame.sort((a, b) => a.assignedAge - b.assignedAge);
    this.totalEvents = this.eventsForThisGame.length;
  }

  checkConditions(event) {
    if (!event.conditions) return true;
    const c = event.conditions;
    if (c.minIntelligence && this.character.stats.intelligence < c.minIntelligence) return false;
    if (c.minAmbition && this.character.stats.ambition < c.minAmbition) return false;
    if (c.region && this.character.regionType !== c.region) return false;
    if (c.hasFlag && !this.character.hasFlag(c.hasFlag)) return false;
    if (c.gender && this.character.gender !== c.gender) return false;
    return true;
  }

  getBirthInfo() {
    const c = this.character;
    return {
      gender: c.getGenderText(),
      birthplace: c.birthplace,
      regionType: c.regionType === "urban" ? "都市部" : "地方",
      familyWealth: c.familyWealthLabel,
      parentJob: c.parentJob,
      siblings: c.siblings,
      talentLabel: c.talentLabel,
      stats: { ...c.stats },
    };
  }

  getNextEvent() {
    if (this.currentEventIndex >= this.eventsForThisGame.length) {
      this.state = "summary";
      return null;
    }

    const event = this.eventsForThisGame[this.currentEventIndex];
    this.character.age = event.assignedAge;

    if (event.isRandom) {
      this.state = "random_event";
      return {
        type: "random",
        age: event.assignedAge,
        text: event.text,
        effects: event.effects,
        isHighlight: event.isHighlight || false,
        rare: event.rare || false,
        lifeStage: this.character.getLifeStage(),
        stats: { ...this.character.stats },
        progress: this.completedEvents / this.totalEvents,
      };
    }

    this.state = "event";
    return {
      type: "choice",
      age: event.assignedAge,
      text: event.text,
      description: event.description || "",
      choices: event.choices.map(ch => ({ label: ch.label })),
      lifeStage: this.character.getLifeStage(),
      stats: { ...this.character.stats },
      progress: this.completedEvents / this.totalEvents,
    };
  }

  processRandomEvent() {
    const event = this.eventsForThisGame[this.currentEventIndex];
    const changes = this.character.modifyStats(event.effects);

    if (event.rare) this.character.rareEvents++;

    this.character.addHistory({
      text: event.text,
      isHighlight: event.isHighlight || false,
      rare: event.rare || false,
    });

    this.currentEventIndex++;
    this.completedEvents++;
    this.state = "outcome";

    return {
      text: event.text,
      effects: changes,
      rare: event.rare || false,
      stats: { ...this.character.stats },
    };
  }

  makeChoice(choiceIndex) {
    const event = this.eventsForThisGame[this.currentEventIndex];
    const choice = event.choices[choiceIndex];
    const outcome = this.pickOutcome(choice.outcomes);
    const changes = this.character.modifyStats(outcome.effects);

    if (outcome.flag) this.character.addFlag(outcome.flag);
    if (outcome.rare) this.character.rareEvents++;

    // Update job/education based on flags
    this.updateLifeStatus(outcome.flag);

    this.character.addHistory({
      text: outcome.text,
      choiceLabel: choice.label,
      isHighlight: outcome.isHighlight || false,
      rare: outcome.rare || false,
    });

    this.currentEventIndex++;
    this.completedEvents++;
    this.state = "outcome";

    // Re-check conditions for future events
    this.refreshFutureEvents();

    return {
      text: outcome.text,
      effects: changes,
      rare: outcome.rare || false,
      isHighlight: outcome.isHighlight || false,
      stats: { ...this.character.stats },
    };
  }

  updateLifeStatus(flag) {
    if (!flag) return;
    const c = this.character;
    if (flag === "top_university" || flag === "university") c.education = "大学卒";
    if (flag === "vocational") c.education = "専門学校卒";
    if (flag === "early_career") c.education = "高卒";
    if (flag === "big_company") { c.job = "大手企業"; c.jobIndustry = "大手"; }
    if (flag === "venture") { c.job = "ベンチャー企業"; }
    if (flag === "freelance") { c.job = "フリーランス"; }
    if (flag === "office_worker") { c.job = "会社員"; }
    if (flag === "entrepreneur_success" || flag === "entrepreneur") { c.job = "起業家"; }
    if (flag === "manager") { c.job = (c.job || "会社員") + "（管理職）"; }
    if (flag === "executive") { c.job = "役員"; }
    if (flag === "married") { c.partner = true; }
    if (flag === "parent") { c.children = Math.max(c.children + 1, 1); }
    if (flag === "homeowner") { c.homeOwner = true; }
    if (flag === "second_career") { c.job = "第二のキャリア"; }
  }

  refreshFutureEvents() {
    // Re-filter future events based on new flags/stats
    for (let i = this.currentEventIndex; i < this.eventsForThisGame.length; i++) {
      const event = this.eventsForThisGame[i];
      if (event.isRandom) continue;
      if (!this.checkConditions(event)) {
        // Replace with a random eligible event from the same pool
        const stage = this.getStageForAge(event.assignedAge);
        if (stage) {
          const pool = EventPool[stage.key] || [];
          const eligible = pool.filter(e =>
            this.checkConditions(e) &&
            !this.eventsForThisGame.some(ev => ev.id === e.id)
          );
          if (eligible.length > 0) {
            const replacement = eligible[Math.floor(Math.random() * eligible.length)];
            this.eventsForThisGame[i] = { ...replacement, assignedAge: event.assignedAge };
          } else {
            this.eventsForThisGame.splice(i, 1);
            this.totalEvents--;
            i--;
          }
        }
      }
    }
  }

  getStageForAge(age) {
    return this.lifeStages.find(s => age >= s.ageRange[0] && age <= s.ageRange[1]);
  }

  getSummary() {
    // Determine final age (life expectancy with some randomness)
    const baseExpectancy = this.character.gender === "male"
      ? Statistics.health.lifeExpectancy.male
      : Statistics.health.lifeExpectancy.female;
    const healthMod = (this.character.stats.health - 50) * 0.2;
    const finalAge = Math.floor(baseExpectancy + healthMod + (Math.random() * 10 - 5));
    this.character.age = Math.max(finalAge, 65);

    const summary = this.character.getSummary();
    summary.totalEvents = this.totalEvents;

    // Generate "what if" alternative
    const lastEvent = this.character.history[this.character.history.length - 1];
    summary.whatIf = lastEvent
      ? `もし「${lastEvent.choiceLabel || "別の道"}」を選んでいなかったら...？`
      : "別の人生も気になりませんか？";

    // Rarity score
    if (this.character.rareEvents >= 3) summary.rarity = "超レア人生";
    else if (this.character.rareEvents >= 2) summary.rarity = "レア人生";
    else if (this.character.rareEvents >= 1) summary.rarity = "ちょっとレア";
    else summary.rarity = null;

    return summary;
  }

  // Utilities
  pickOutcome(outcomes) {
    let rand = Math.random();
    for (const outcome of outcomes) {
      rand -= outcome.probability;
      if (rand <= 0) return outcome;
    }
    return outcomes[outcomes.length - 1];
  }

  shuffleAndPick(array, count) {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
