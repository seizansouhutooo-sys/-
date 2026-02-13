const Statistics = {
  birth: {
    genderRatio: { male: 0.513, female: 0.487 },
    regionRatio: { urban: 0.65, rural: 0.35 },
    siblingDistribution: [
      { count: 0, probability: 0.19 },
      { count: 1, probability: 0.45 },
      { count: 2, probability: 0.27 },
      { count: 3, probability: 0.09 },
    ],
    familyWealthDistribution: [
      { level: 1, probability: 0.10, label: "困窮" },
      { level: 2, probability: 0.25, label: "やや苦しい" },
      { level: 3, probability: 0.35, label: "普通" },
      { level: 4, probability: 0.20, label: "やや裕福" },
      { level: 5, probability: 0.10, label: "裕福" },
    ],
    parentJobDistribution: [
      { job: "会社員", probability: 0.40 },
      { job: "公務員", probability: 0.08 },
      { job: "自営業", probability: 0.12 },
      { job: "工場勤務", probability: 0.10 },
      { job: "医療従事者", probability: 0.06 },
      { job: "教師", probability: 0.04 },
      { job: "農業", probability: 0.04 },
      { job: "飲食業", probability: 0.06 },
      { job: "IT関連", probability: 0.05 },
      { job: "トラック運転手", probability: 0.05 },
    ],
  },

  education: {
    highSchoolRate: 0.98,
    universityRate: { male: 0.60, female: 0.58, overall: 0.58 },
    vocationalRate: 0.16,
    highSchoolJobRate: 0.16,
    topUniversityRate: 0.05,
    dropoutRate: { highSchool: 0.013, university: 0.03 },
  },

  career: {
    averageIncome: {
      20: { male: 277, female: 242 },
      30: { male: 393, female: 309 },
      40: { male: 485, female: 328 },
      50: { male: 537, female: 330 },
      60: { male: 396, female: 270 },
    },
    jobChangeRate: 0.50,
    unemploymentRate: 0.026,
    startupRate: 0.05,
    startupSuccessRate: 0.30,
    industries: [
      { name: "IT・通信", probability: 0.12, growth: "high" },
      { name: "製造業", probability: 0.15, growth: "medium" },
      { name: "サービス業", probability: 0.18, growth: "medium" },
      { name: "金融・保険", probability: 0.06, growth: "medium" },
      { name: "医療・福祉", probability: 0.13, growth: "high" },
      { name: "建設", probability: 0.07, growth: "low" },
      { name: "小売・卸売", probability: 0.12, growth: "low" },
      { name: "教育", probability: 0.05, growth: "medium" },
      { name: "公務員", probability: 0.06, growth: "stable" },
      { name: "飲食・宿泊", probability: 0.06, growth: "low" },
    ],
  },

  marriage: {
    averageAge: { male: 31.1, female: 29.7 },
    neverMarriedRate: { male: 0.28, female: 0.18 },
    divorceRate: 0.35,
    averageChildren: 1.20,
    childDistribution: [
      { count: 0, probability: 0.30 },
      { count: 1, probability: 0.25 },
      { count: 2, probability: 0.30 },
      { count: 3, probability: 0.12 },
      { count: 4, probability: 0.03 },
    ],
  },

  health: {
    lifeExpectancy: { male: 81.5, female: 87.6 },
    majorHealthEvents: [
      { name: "大きな病気", ageRange: [40, 70], annualRate: 0.02 },
      { name: "生活習慣病", ageRange: [35, 65], annualRate: 0.03 },
      { name: "メンタルヘルス不調", ageRange: [20, 50], annualRate: 0.04 },
      { name: "交通事故", ageRange: [16, 80], annualRate: 0.005 },
      { name: "スポーツ怪我", ageRange: [10, 40], annualRate: 0.01 },
    ],
  },

  finance: {
    homeOwnershipRate: 0.61,
    averageHomePurchaseAge: 38,
    averageSavings: {
      20: 176,
      30: 494,
      40: 657,
      50: 1048,
      60: 1862,
    },
    investmentRate: 0.20,
  },

  regions: {
    urban: {
      name: "都市部",
      areas: ["東京", "大阪", "名古屋", "横浜", "福岡", "札幌", "神戸", "京都"],
      costOfLiving: 1.2,
      jobOpportunity: 1.3,
    },
    rural: {
      name: "地方",
      areas: ["青森", "秋田", "山形", "富山", "島根", "高知", "宮崎", "沖縄"],
      costOfLiving: 0.8,
      jobOpportunity: 0.7,
    },
  },

  talentTypes: [
    { type: "academic", label: "学力型", probability: 0.25 },
    { type: "athletic", label: "運動型", probability: 0.20 },
    { type: "artistic", label: "芸術型", probability: 0.15 },
    { type: "social", label: "社交型", probability: 0.25 },
    { type: "technical", label: "技術型", probability: 0.15 },
  ],
};
