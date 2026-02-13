const EventPool = {
  // ============================================
  // 幼少期 (0-5歳)
  // ============================================
  infant: [
    {
      id: "first_friend",
      ageRange: [3, 5],
      category: "social",
      text: "近所に同い年の子がいる。遊びに行く？",
      description: "初めての友達ができるかもしれない。",
      choices: [
        {
          label: "毎日遊びに行く",
          outcomes: [
            { probability: 0.6, text: "親友ができた！毎日が楽しい", effects: { social: 10, happiness: 10 }, isHighlight: false },
            { probability: 0.3, text: "ケンカもするけど仲良しになった", effects: { social: 8, happiness: 5 } },
            { probability: 0.1, text: "いじわるされて泣いて帰った...", effects: { social: -5, happiness: -5 } },
          ]
        },
        {
          label: "家で一人遊びする",
          outcomes: [
            { probability: 0.5, text: "ブロックで遊んで想像力が育った", effects: { intelligence: 8, happiness: 3 } },
            { probability: 0.3, text: "絵本が大好きになった", effects: { intelligence: 10, happiness: 5 }, flag: "bookworm" },
            { probability: 0.2, text: "ちょっと寂しかった", effects: { happiness: -3, social: -3 } },
          ]
        }
      ]
    },
    {
      id: "kindergarten_type",
      ageRange: [3, 5],
      category: "education",
      text: "幼稚園でお遊戯会がある。何の役をやる？",
      description: "初めての舞台。ドキドキする。",
      choices: [
        {
          label: "主役に立候補する",
          outcomes: [
            { probability: 0.4, text: "堂々と演じきった！拍手喝采", effects: { social: 10, ambition: 10, happiness: 8 }, isHighlight: true },
            { probability: 0.4, text: "緊張してセリフを忘れたけど頑張った", effects: { ambition: 5, social: 3 } },
            { probability: 0.2, text: "泣いてしまったけどいい思い出に", effects: { social: 2, happiness: -2 } },
          ]
        },
        {
          label: "裏方を手伝う",
          outcomes: [
            { probability: 0.5, text: "小道具作りが楽しかった！", effects: { intelligence: 5, happiness: 5 } },
            { probability: 0.3, text: "先生にすごく褒められた", effects: { happiness: 8, social: 3 } },
            { probability: 0.2, text: "みんなの役に立てて嬉しかった", effects: { social: 5, happiness: 5 } },
          ]
        }
      ]
    },
    {
      id: "childhood_pet",
      ageRange: [4, 5],
      category: "life",
      text: "「ペットが欲しい！」と親にねだっている。",
      description: "命の大切さを学ぶ機会になるかも。",
      choices: [
        {
          label: "犬を飼うことになった",
          outcomes: [
            { probability: 0.6, text: "毎日散歩して元気いっぱい！", effects: { health: 8, happiness: 10, social: 3 }, flag: "pet_lover" },
            { probability: 0.3, text: "お世話は大変だけど愛着が湧いた", effects: { happiness: 5, ambition: 3 } },
            { probability: 0.1, text: "アレルギーが判明...", effects: { health: -5, happiness: -3 } },
          ]
        },
        {
          label: "金魚を飼うことになった",
          outcomes: [
            { probability: 0.5, text: "毎日餌やりを欠かさない！責任感が育った", effects: { ambition: 5, intelligence: 3 } },
            { probability: 0.3, text: "金魚が増えてびっくり！", effects: { happiness: 8, intelligence: 5 } },
            { probability: 0.2, text: "すぐ死んでしまって命について考えた", effects: { intelligence: 5, happiness: -5 } },
          ]
        }
      ]
    },
    {
      id: "early_talent",
      ageRange: [3, 5],
      category: "education",
      text: "習い事をさせてもらえることに。何を選ぶ？",
      description: "親の期待もあるみたい。",
      choices: [
        {
          label: "ピアノ教室",
          outcomes: [
            { probability: 0.4, text: "どんどん上達して発表会で拍手された！", effects: { intelligence: 8, happiness: 8 }, flag: "music_talent" },
            { probability: 0.4, text: "練習は嫌だけどちょっと弾けるようになった", effects: { intelligence: 5, ambition: 3 } },
            { probability: 0.2, text: "つまらなくてすぐ辞めた", effects: { happiness: -3 } },
          ]
        },
        {
          label: "水泳教室",
          outcomes: [
            { probability: 0.5, text: "泳ぐのが大好きに！体力がついた", effects: { health: 10, happiness: 5 }, flag: "swimmer" },
            { probability: 0.3, text: "最初は怖かったけど克服した", effects: { health: 5, ambition: 5 } },
            { probability: 0.2, text: "風邪をひきやすくなった...？", effects: { health: -3, happiness: -2 } },
          ]
        }
      ]
    },
    {
      id: "family_move",
      ageRange: [3, 5],
      category: "life",
      text: "親の仕事の都合で引っ越しの話が出ている。",
      description: "新しい環境での生活が始まるかも。",
      choices: [
        {
          label: "新しい街に引っ越す",
          outcomes: [
            { probability: 0.5, text: "新しい友達ができた！世界が広がった", effects: { social: 5, happiness: 5, intelligence: 3 } },
            { probability: 0.3, text: "慣れるまで時間がかかった", effects: { social: -3, happiness: -3, ambition: 3 } },
            { probability: 0.2, text: "前の友達が恋しい...", effects: { happiness: -5, social: -5 } },
          ]
        },
        {
          label: "引っ越さずに残る",
          outcomes: [
            { probability: 0.6, text: "慣れ親しんだ環境で安心して過ごせた", effects: { happiness: 5 } },
            { probability: 0.3, text: "パパ(ママ)が単身赴任に...寂しい", effects: { happiness: -5, social: -3 } },
            { probability: 0.1, text: "近所の友達とますます仲良くなった", effects: { social: 8, happiness: 5 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 小学生 (6-12歳)
  // ============================================
  elementary: [
    {
      id: "school_grades",
      ageRange: [7, 10],
      category: "education",
      text: "テストで思ったより良い点が取れた！勉強を頑張る？",
      description: "努力の成果が出始めている。",
      choices: [
        {
          label: "もっと勉強を頑張る",
          outcomes: [
            { probability: 0.5, text: "クラスでトップクラスの成績に！", effects: { intelligence: 12, ambition: 5, social: -3 } },
            { probability: 0.3, text: "塾にも通い始めた", effects: { intelligence: 8, wealth: -3, happiness: -2 }, flag: "cram_school" },
            { probability: 0.2, text: "勉強しすぎて友達と遊ぶ時間が減った", effects: { intelligence: 10, social: -8, happiness: -5 } },
          ]
        },
        {
          label: "遊びも大事にする",
          outcomes: [
            { probability: 0.5, text: "友達と外で遊びまくった！楽しい日々", effects: { social: 10, health: 8, happiness: 10 } },
            { probability: 0.3, text: "バランスよく過ごせた", effects: { social: 5, happiness: 5, intelligence: 3 } },
            { probability: 0.2, text: "ゲームにハマりすぎた", effects: { happiness: 5, intelligence: -3, health: -3 } },
          ]
        }
      ]
    },
    {
      id: "elementary_bully",
      ageRange: [8, 12],
      category: "social",
      text: "クラスでいじめが起きている。自分も標的にされそう...",
      description: "人生の試練の一つ。どう向き合う？",
      choices: [
        {
          label: "先生や親に相談する",
          outcomes: [
            { probability: 0.5, text: "大人が動いてくれて解決した", effects: { happiness: 5, social: 3 }, isHighlight: true },
            { probability: 0.3, text: "なかなか解決しなかったけど、味方がいて心強かった", effects: { social: 5, happiness: -3 } },
            { probability: 0.2, text: "チクったと言われてさらにつらくなった...", effects: { happiness: -10, social: -8 } },
          ]
        },
        {
          label: "自分で立ち向かう",
          outcomes: [
            { probability: 0.3, text: "勇気を出して言い返したら止まった！", effects: { ambition: 10, social: 8, happiness: 5 }, isHighlight: true },
            { probability: 0.4, text: "つらい時期だったけど、強くなれた", effects: { ambition: 8, happiness: -5 } },
            { probability: 0.3, text: "傷ついた...でもいつか乗り越える", effects: { happiness: -10, social: -5, ambition: 3 } },
          ]
        }
      ]
    },
    {
      id: "sports_team",
      ageRange: [8, 12],
      category: "activity",
      text: "少年野球(サッカー)チームに誘われた！",
      description: "チームスポーツの経験は大きい。",
      choices: [
        {
          label: "入団する",
          outcomes: [
            { probability: 0.4, text: "レギュラーになった！仲間と勝利の喜び", effects: { health: 10, social: 10, happiness: 8 }, flag: "sports_kid" },
            { probability: 0.4, text: "補欠だけど練習が楽しい", effects: { health: 8, social: 5, ambition: 3 } },
            { probability: 0.2, text: "監督が厳しすぎて嫌になった...", effects: { health: 5, happiness: -5, ambition: -3 } },
          ]
        },
        {
          label: "断って別のことをする",
          outcomes: [
            { probability: 0.4, text: "漫画を描くのにハマった！", effects: { intelligence: 5, happiness: 8 }, flag: "manga_kid" },
            { probability: 0.3, text: "プログラミングに出会った", effects: { intelligence: 12, happiness: 5 }, flag: "early_programmer" },
            { probability: 0.3, text: "ゲームの大会で優勝した！", effects: { intelligence: 5, happiness: 10, social: 3 }, flag: "gamer" },
          ]
        }
      ]
    },
    {
      id: "family_event_elem",
      ageRange: [8, 12],
      category: "life",
      text: "親が離婚するかもしれないと聞いてしまった...",
      description: "家族の形が変わるかもしれない。",
      choices: [
        {
          label: "お母さんについていく",
          outcomes: [
            { probability: 0.5, text: "母子家庭は大変だけど、お母さんと二人三脚で頑張った", effects: { ambition: 8, wealth: -10, happiness: -5, social: 3 } },
            { probability: 0.3, text: "新しい生活にも慣れてきた", effects: { ambition: 5, happiness: -3 } },
            { probability: 0.2, text: "お父さんが時々会いに来てくれる", effects: { happiness: 3, social: 3 } },
          ]
        },
        {
          label: "お父さんについていく",
          outcomes: [
            { probability: 0.5, text: "お父さんが不器用ながら頑張ってくれた", effects: { ambition: 5, happiness: -3, social: -3 } },
            { probability: 0.3, text: "おばあちゃんが手伝いに来てくれた", effects: { happiness: 3, social: 5 } },
            { probability: 0.2, text: "経済的には安定していた", effects: { wealth: 5, happiness: -5 } },
          ]
        }
      ]
    },
    {
      id: "summer_adventure",
      ageRange: [8, 12],
      category: "life",
      text: "夏休み！どう過ごす？",
      description: "長い夏休み。思い出を作ろう。",
      choices: [
        {
          label: "田舎のおじいちゃん家に行く",
          outcomes: [
            { probability: 0.5, text: "虫取りや川遊び！最高の夏だった", effects: { happiness: 12, health: 5 }, isHighlight: true },
            { probability: 0.3, text: "おじいちゃんの昔話が面白かった", effects: { intelligence: 5, happiness: 5, social: 3 } },
            { probability: 0.2, text: "星空がきれいで感動した。将来の夢ができた", effects: { ambition: 10, happiness: 8 }, flag: "dreamer" },
          ]
        },
        {
          label: "自由研究に没頭する",
          outcomes: [
            { probability: 0.4, text: "コンテストで入賞した！", effects: { intelligence: 12, ambition: 8, happiness: 8 }, flag: "science_kid", isHighlight: true },
            { probability: 0.4, text: "夢中になれるものが見つかった", effects: { intelligence: 8, happiness: 5 } },
            { probability: 0.2, text: "結局ギリギリまでやらなかった...", effects: { happiness: -3 } },
          ]
        }
      ]
    },
    {
      id: "transfer_student",
      ageRange: [9, 12],
      category: "social",
      text: "転校生がやってきた。どう接する？",
      description: "新しい出会いのチャンス。",
      choices: [
        {
          label: "積極的に話しかける",
          outcomes: [
            { probability: 0.5, text: "親友になった！視野が広がった", effects: { social: 12, happiness: 8 } },
            { probability: 0.3, text: "仲良くなって色んなことを教えてもらった", effects: { social: 8, intelligence: 5 } },
            { probability: 0.2, text: "海外から来た子で英語を教えてもらった！", effects: { intelligence: 10, social: 8 }, flag: "english_early" },
          ]
        },
        {
          label: "様子を見る",
          outcomes: [
            { probability: 0.4, text: "自然と仲良くなれた", effects: { social: 5, happiness: 3 } },
            { probability: 0.3, text: "話すきっかけを逃してしまった", effects: { social: -3 } },
            { probability: 0.3, text: "その子が人気者になった。ちょっと羨ましい", effects: { ambition: 5, social: -3 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 中学生 (13-15歳)
  // ============================================
  middle: [
    {
      id: "middle_school_club",
      ageRange: [13, 15],
      category: "activity",
      text: "中学の部活、何に入る？",
      description: "3年間を左右する大きな決断。",
      choices: [
        {
          label: "運動部（サッカー/バスケ/テニス等）",
          outcomes: [
            { probability: 0.4, text: "県大会出場！仲間との絆は一生もの", effects: { health: 12, social: 10, happiness: 8 }, flag: "sports_club" },
            { probability: 0.4, text: "毎日くたくただけど充実してた", effects: { health: 8, social: 8, intelligence: -3 } },
            { probability: 0.2, text: "先輩の上下関係がキツかった...", effects: { health: 5, social: -3, happiness: -5 } },
          ]
        },
        {
          label: "文化部（吹奏楽/美術/科学等）",
          outcomes: [
            { probability: 0.4, text: "コンクールで金賞！努力が報われた", effects: { intelligence: 10, happiness: 10, ambition: 5 }, flag: "culture_club", isHighlight: true },
            { probability: 0.4, text: "自分の好きなことに没頭できた", effects: { intelligence: 8, happiness: 8 } },
            { probability: 0.2, text: "地味だけど居心地のいい場所だった", effects: { happiness: 5, social: 5 } },
          ]
        }
      ]
    },
    {
      id: "first_love",
      ageRange: [13, 15],
      category: "social",
      text: "気になる人ができた...！告白する？",
      description: "胸がドキドキする。初恋かもしれない。",
      choices: [
        {
          label: "勇気を出して告白する",
          outcomes: [
            { probability: 0.3, text: "OKもらえた！初めての恋人", effects: { happiness: 15, social: 8 }, flag: "first_love_success", isHighlight: true },
            { probability: 0.4, text: "振られた...でも伝えられてスッキリ", effects: { happiness: -5, ambition: 5, social: 3 } },
            { probability: 0.3, text: "気まずくなってしまった", effects: { happiness: -8, social: -5 } },
          ]
        },
        {
          label: "気持ちを胸にしまう",
          outcomes: [
            { probability: 0.4, text: "勉強に集中できた。今はそれでいい", effects: { intelligence: 8, ambition: 5 } },
            { probability: 0.3, text: "ずっとモヤモヤが残った", effects: { happiness: -5, ambition: -3 } },
            { probability: 0.3, text: "友達として仲良くなれた", effects: { social: 8, happiness: 3 } },
          ]
        }
      ]
    },
    {
      id: "high_school_choice",
      ageRange: [14, 15],
      category: "education",
      text: "高校受験が近づいている。志望校はどうする？",
      description: "人生初の大きな進路選択。",
      choices: [
        {
          label: "偏差値の高い進学校を目指す",
          outcomes: [
            { probability: 0.4, text: "猛勉強の末、合格！新しい世界が待っている", effects: { intelligence: 12, ambition: 10, happiness: 8 }, flag: "top_high_school", isHighlight: true },
            { probability: 0.3, text: "第二志望になったけど十分いい学校", effects: { intelligence: 8, ambition: 3 } },
            { probability: 0.3, text: "滑り止めに...悔しいけど頑張る", effects: { intelligence: 5, happiness: -8, ambition: 8 } },
          ]
        },
        {
          label: "やりたいことがある学校を選ぶ",
          outcomes: [
            { probability: 0.5, text: "自分に合った環境で伸び伸び過ごせた！", effects: { happiness: 10, ambition: 5, social: 5 } },
            { probability: 0.3, text: "専門的なスキルが身についた", effects: { intelligence: 8, ambition: 8 }, flag: "specialized_school" },
            { probability: 0.2, text: "思ったのと違ったかも...でもまぁいい", effects: { happiness: -3, social: 3 } },
          ]
        }
      ]
    },
    {
      id: "middle_rebellion",
      ageRange: [13, 15],
      category: "life",
      text: "親との関係がうまくいかない。反抗期？",
      description: "大人への階段を登っている。",
      choices: [
        {
          label: "思いっきり反抗する",
          outcomes: [
            { probability: 0.4, text: "ぶつかったけど、お互いの気持ちがわかった", effects: { ambition: 8, social: -3, happiness: 3 } },
            { probability: 0.3, text: "友達と夜遊びを覚えた", effects: { social: 8, happiness: 5, intelligence: -5 }, flag: "rebellious" },
            { probability: 0.3, text: "家に居場所がない気がした", effects: { happiness: -10, ambition: 5, social: -5 } },
          ]
        },
        {
          label: "我慢して過ごす",
          outcomes: [
            { probability: 0.5, text: "大人になってから親に感謝できた", effects: { intelligence: 5, happiness: 3 } },
            { probability: 0.3, text: "本音を言えずストレスが溜まった", effects: { happiness: -5, health: -3 } },
            { probability: 0.2, text: "日記を書くようになった。将来役に立つかも", effects: { intelligence: 5, happiness: 3 }, flag: "diary_writer" },
          ]
        }
      ]
    },
    {
      id: "middle_discovery",
      ageRange: [13, 15],
      category: "life",
      text: "インターネットで新しい世界を知った。何にハマる？",
      description: "ネットは可能性の宝庫。",
      choices: [
        {
          label: "動画制作・配信を始める",
          outcomes: [
            { probability: 0.3, text: "フォロワーが1000人超えた！", effects: { social: 10, ambition: 10, happiness: 10 }, flag: "content_creator", isHighlight: true },
            { probability: 0.4, text: "編集スキルが身についた", effects: { intelligence: 8, ambition: 5 } },
            { probability: 0.3, text: "ネットの怖さも知った", effects: { intelligence: 5, happiness: -3 } },
          ]
        },
        {
          label: "プログラミング・ゲーム制作を始める",
          outcomes: [
            { probability: 0.3, text: "自作ゲームを公開したらバズった！", effects: { intelligence: 12, ambition: 10, happiness: 10 }, flag: "young_developer", isHighlight: true },
            { probability: 0.4, text: "コードを書くのが楽しくてしょうがない", effects: { intelligence: 10, happiness: 5 }, flag: "programmer" },
            { probability: 0.3, text: "難しくて挫折...でも少しは覚えた", effects: { intelligence: 5, ambition: -3 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 高校生 (16-18歳)
  // ============================================
  high: [
    {
      id: "high_school_club",
      ageRange: [16, 18],
      category: "activity",
      text: "高校の部活をどうする？",
      description: "最後の青春かもしれない。",
      choices: [
        {
          label: "ガチで全国を目指す",
          outcomes: [
            { probability: 0.2, text: "全国大会出場！人生が変わった", effects: { health: 8, social: 12, ambition: 15, happiness: 12 }, flag: "national_athlete", isHighlight: true, rare: true },
            { probability: 0.5, text: "県大会で負けたけど最高の青春だった", effects: { health: 8, social: 10, happiness: 8 } },
            { probability: 0.3, text: "怪我で離脱...悔しい", effects: { health: -8, happiness: -8, ambition: 5 } },
          ]
        },
        {
          label: "帰宅部で自分の道を行く",
          outcomes: [
            { probability: 0.4, text: "バイトを始めてお金の大切さを知った", effects: { wealth: 10, social: 5, ambition: 5 }, flag: "early_worker" },
            { probability: 0.3, text: "独学でスキルを磨いた", effects: { intelligence: 12, ambition: 8 } },
            { probability: 0.3, text: "自由だけどちょっと孤独", effects: { happiness: -3, social: -5, intelligence: 5 } },
          ]
        }
      ]
    },
    {
      id: "university_exam",
      ageRange: [17, 18],
      category: "education",
      text: "大学受験の季節。どうする？",
      description: "人生の大きな分岐点。",
      choices: [
        {
          label: "難関大学に挑戦する",
          outcomes: [
            { probability: 0.3, text: "合格！努力が報われた", effects: { intelligence: 10, ambition: 10, happiness: 15 }, flag: "top_university", isHighlight: true },
            { probability: 0.4, text: "第二志望だけど良い大学に入れた", effects: { intelligence: 8, happiness: 5 }, flag: "university" },
            { probability: 0.3, text: "浪人することに...でも諦めない", effects: { intelligence: 5, happiness: -8, ambition: 10 }, flag: "ronin" },
          ]
        },
        {
          label: "大学以外の道を選ぶ",
          outcomes: [
            { probability: 0.4, text: "専門学校で手に職をつけた！", effects: { intelligence: 8, ambition: 5, wealth: 3 }, flag: "vocational" },
            { probability: 0.3, text: "すぐ就職して社会に出た", effects: { wealth: 10, ambition: 5, social: 5 }, flag: "early_career" },
            { probability: 0.3, text: "フリーターしながら夢を追う", effects: { happiness: 5, ambition: 8, wealth: -5 }, flag: "dreamer_path" },
          ]
        }
      ]
    },
    {
      id: "high_school_romance",
      ageRange: [16, 18],
      category: "social",
      text: "高校で恋愛のチャンスが。どうする？",
      description: "青春の1ページ。",
      choices: [
        {
          label: "恋愛を楽しむ",
          outcomes: [
            { probability: 0.4, text: "素敵な人と付き合えた。かけがえのない思い出", effects: { happiness: 12, social: 8 }, flag: "high_school_love", isHighlight: true },
            { probability: 0.3, text: "別れもあったけどいい経験になった", effects: { social: 5, happiness: 3 } },
            { probability: 0.3, text: "失恋して勉強に手がつかなかった", effects: { happiness: -8, intelligence: -5, social: 3 } },
          ]
        },
        {
          label: "勉強・部活を優先する",
          outcomes: [
            { probability: 0.5, text: "打ち込んだことが力になった", effects: { intelligence: 8, ambition: 8 } },
            { probability: 0.3, text: "ちょっと青春を逃した気がする", effects: { intelligence: 5, happiness: -5 } },
            { probability: 0.2, text: "後から来る出会いのほうが大きかった", effects: { ambition: 5, intelligence: 5 } },
          ]
        }
      ]
    },
    {
      id: "high_school_crisis",
      ageRange: [16, 18],
      category: "life",
      text: "将来のことを考えると不安になる...",
      description: "自分は何がしたいんだろう？",
      choices: [
        {
          label: "色んな人の話を聞いてみる",
          outcomes: [
            { probability: 0.4, text: "尊敬できる大人に出会えた！目標ができた", effects: { ambition: 12, happiness: 8 }, flag: "has_mentor", isHighlight: true },
            { probability: 0.4, text: "色んな生き方があると知った", effects: { intelligence: 5, ambition: 5, happiness: 5 } },
            { probability: 0.2, text: "余計に迷ってしまった...", effects: { happiness: -3, ambition: -3 } },
          ]
        },
        {
          label: "今を楽しむことに集中する",
          outcomes: [
            { probability: 0.5, text: "友達との思い出がたくさんできた！", effects: { social: 10, happiness: 10 } },
            { probability: 0.3, text: "やりたいことは後から見つかるさ", effects: { happiness: 5 } },
            { probability: 0.2, text: "気づいたら周りは進路が決まっていた...", effects: { ambition: -5, happiness: -5 } },
          ]
        }
      ]
    },
    {
      id: "high_school_part_time",
      ageRange: [16, 18],
      category: "career",
      text: "バイトを始めようか迷っている。",
      description: "初めてお金を稼ぐ経験。",
      choices: [
        {
          label: "飲食店でバイトする",
          outcomes: [
            { probability: 0.5, text: "接客スキルとコミュ力が鍛えられた！", effects: { social: 10, wealth: 5, happiness: 3 } },
            { probability: 0.3, text: "まかないが美味しくて太った", effects: { wealth: 5, health: -3, happiness: 5 } },
            { probability: 0.2, text: "ブラックバイトだった...", effects: { wealth: 3, happiness: -8, health: -5 } },
          ]
        },
        {
          label: "バイトせず勉強・趣味に使う",
          outcomes: [
            { probability: 0.5, text: "好きなことに打ち込めた", effects: { intelligence: 8, happiness: 5 } },
            { probability: 0.3, text: "お金がなくて友達の遊びに行けない時も...", effects: { intelligence: 5, social: -5, happiness: -3 } },
            { probability: 0.2, text: "この時間が後の人生で活きた", effects: { intelligence: 10, ambition: 5 } },
          ]
        }
      ]
    },
    {
      id: "high_school_talent",
      ageRange: [16, 18],
      category: "life",
      text: "SNSで自分の作品が注目され始めた！",
      description: "才能が開花するかもしれない。",
      conditions: { minIntelligence: 50 },
      choices: [
        {
          label: "本格的に発信を続ける",
          outcomes: [
            { probability: 0.2, text: "バズった！フォロワー1万人突破", effects: { social: 15, ambition: 12, happiness: 12 }, flag: "influencer", isHighlight: true, rare: true },
            { probability: 0.5, text: "少しずつファンが増えていく", effects: { social: 8, ambition: 8, happiness: 5 } },
            { probability: 0.3, text: "アンチコメントに心が折れそう...", effects: { happiness: -8, ambition: 3 } },
          ]
        },
        {
          label: "趣味の範囲にとどめる",
          outcomes: [
            { probability: 0.5, text: "マイペースに楽しめた", effects: { happiness: 8, intelligence: 3 } },
            { probability: 0.3, text: "あの時もっとやっていれば...と後で思うかも", effects: { happiness: 3 } },
            { probability: 0.2, text: "趣味仲間ができて楽しい", effects: { social: 8, happiness: 5 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 青年期 (19-25歳)
  // ============================================
  young: [
    {
      id: "university_life",
      ageRange: [19, 22],
      category: "education",
      conditions: { hasFlag: "university" },
      text: "大学生活。何に力を入れる？",
      description: "自由な時間がたっぷりある。",
      choices: [
        {
          label: "勉学に打ち込む",
          outcomes: [
            { probability: 0.4, text: "ゼミの教授に認められて研究の道が開けた", effects: { intelligence: 12, ambition: 8 }, flag: "researcher" },
            { probability: 0.4, text: "資格をたくさん取得した", effects: { intelligence: 10, ambition: 5, wealth: 3 } },
            { probability: 0.2, text: "成績優秀で奨学金をもらえた！", effects: { intelligence: 8, wealth: 10, happiness: 5 }, isHighlight: true },
          ]
        },
        {
          label: "サークル・人脈作りに励む",
          outcomes: [
            { probability: 0.4, text: "一生の友達ができた", effects: { social: 15, happiness: 10 }, isHighlight: true },
            { probability: 0.3, text: "飲み会ばかりで単位がヤバい", effects: { social: 10, intelligence: -5, happiness: 5 } },
            { probability: 0.3, text: "先輩の紹介で良い就職先と繋がった", effects: { social: 8, wealth: 5, ambition: 5 }, flag: "good_network" },
          ]
        }
      ]
    },
    {
      id: "first_job",
      ageRange: [20, 25],
      category: "career",
      text: "就活（または仕事探し）の時期。どんな道を選ぶ？",
      description: "社会人としてのスタート。",
      choices: [
        {
          label: "大手企業・安定を目指す",
          outcomes: [
            { probability: 0.3, text: "大手企業に内定！将来安泰？", effects: { wealth: 12, ambition: 5, happiness: 8 }, flag: "big_company", isHighlight: true },
            { probability: 0.4, text: "中堅企業に就職。堅実なスタート", effects: { wealth: 8, happiness: 3 }, flag: "office_worker" },
            { probability: 0.3, text: "なかなか決まらず焦った...", effects: { happiness: -8, ambition: -3, wealth: -3 } },
          ]
        },
        {
          label: "やりたいこと・挑戦を優先する",
          outcomes: [
            { probability: 0.3, text: "ベンチャー企業で刺激的な毎日！", effects: { ambition: 12, intelligence: 8, happiness: 8 }, flag: "venture" },
            { probability: 0.3, text: "フリーランスとして独立！", effects: { ambition: 10, wealth: -5, happiness: 5 }, flag: "freelance" },
            { probability: 0.4, text: "不安定だけどやりがいがある", effects: { ambition: 8, happiness: 5, wealth: -3 } },
          ]
        }
      ]
    },
    {
      id: "young_adult_love",
      ageRange: [22, 25],
      category: "social",
      text: "真剣な出会いがあった。この人と付き合う？",
      description: "運命の人かもしれない。",
      choices: [
        {
          label: "付き合ってみる",
          outcomes: [
            { probability: 0.5, text: "いい関係が築けた。毎日が幸せ", effects: { happiness: 12, social: 8 }, flag: "in_relationship" },
            { probability: 0.3, text: "価値観の違いで苦労したけど成長できた", effects: { social: 5, happiness: 3 } },
            { probability: 0.2, text: "半年で別れてしまった...", effects: { happiness: -8, social: -3 } },
          ]
        },
        {
          label: "今はキャリアに集中する",
          outcomes: [
            { probability: 0.5, text: "仕事に打ち込んで成果を出した！", effects: { ambition: 10, wealth: 8 } },
            { probability: 0.3, text: "後であの時...と少し後悔", effects: { ambition: 5, happiness: -5 } },
            { probability: 0.2, text: "趣味を極めて充実した日々", effects: { happiness: 8, intelligence: 5 } },
          ]
        }
      ]
    },
    {
      id: "quarter_life_crisis",
      ageRange: [23, 25],
      category: "life",
      text: "このままでいいのか？人生に迷いが...",
      description: "クォーターライフクライシス。",
      choices: [
        {
          label: "環境を変える（転職・引越し・留学等）",
          outcomes: [
            { probability: 0.3, text: "海外留学して価値観が180度変わった！", effects: { intelligence: 12, social: 8, happiness: 10 }, flag: "studied_abroad", isHighlight: true },
            { probability: 0.4, text: "転職して天職に出会えた", effects: { ambition: 10, happiness: 8, wealth: 5 } },
            { probability: 0.3, text: "変えてみたけどまだ迷っている...", effects: { ambition: 3, happiness: -3 } },
          ]
        },
        {
          label: "今の場所で頑張り続ける",
          outcomes: [
            { probability: 0.5, text: "続けたからこそ見えたものがあった", effects: { ambition: 8, intelligence: 5, happiness: 5 } },
            { probability: 0.3, text: "昇進して責任ある仕事を任された", effects: { wealth: 8, ambition: 8 }, flag: "promoted" },
            { probability: 0.2, text: "マンネリ...でも安定はしている", effects: { wealth: 3, happiness: -3 } },
          ]
        }
      ]
    },
    {
      id: "young_investment",
      ageRange: [22, 25],
      category: "finance",
      text: "少しずつ貯金が貯まってきた。お金をどうする？",
      description: "お金の使い方が未来を変える。",
      choices: [
        {
          label: "投資を始める",
          outcomes: [
            { probability: 0.3, text: "ビットコインが爆上がりした！", effects: { wealth: 20, happiness: 12 }, flag: "investor", isHighlight: true, rare: true },
            { probability: 0.4, text: "コツコツ積立投資で資産が増えた", effects: { wealth: 8, intelligence: 3 } },
            { probability: 0.3, text: "暴落で損した...勉強代だ", effects: { wealth: -10, happiness: -5, intelligence: 5 } },
          ]
        },
        {
          label: "自分への投資（学び・体験）に使う",
          outcomes: [
            { probability: 0.5, text: "資格を取ってキャリアアップ！", effects: { intelligence: 10, ambition: 5, wealth: 5 } },
            { probability: 0.3, text: "海外旅行で世界の広さを知った", effects: { happiness: 10, social: 5 } },
            { probability: 0.2, text: "結局散財しただけかも...？", effects: { wealth: -5, happiness: 3 } },
          ]
        }
      ]
    },
    {
      id: "young_side_project",
      ageRange: [22, 25],
      category: "career",
      text: "副業やサイドプロジェクトを始めるチャンスが。",
      description: "本業以外にもやれることがあるかも。",
      choices: [
        {
          label: "副業を始める",
          outcomes: [
            { probability: 0.2, text: "副業が本業を超えた！独立のチャンス", effects: { wealth: 15, ambition: 12, happiness: 10 }, flag: "side_business_success", isHighlight: true, rare: true },
            { probability: 0.5, text: "月数万円の収入に。いい経験", effects: { wealth: 8, intelligence: 5, ambition: 5 } },
            { probability: 0.3, text: "忙しすぎて体を壊しかけた", effects: { wealth: 3, health: -8, happiness: -5 } },
          ]
        },
        {
          label: "本業に全力投球する",
          outcomes: [
            { probability: 0.5, text: "認められて大きなプロジェクトを任された", effects: { ambition: 10, wealth: 8, social: 5 } },
            { probability: 0.3, text: "着実にスキルが上がっている", effects: { intelligence: 8, ambition: 5 } },
            { probability: 0.2, text: "ワークライフバランスを大事にできた", effects: { happiness: 8, health: 5 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 壮年期 (26-40歳)
  // ============================================
  adult: [
    {
      id: "marriage_decision",
      ageRange: [26, 35],
      category: "social",
      text: "結婚の話が出ている。どうする？",
      description: "人生の大きな決断。",
      choices: [
        {
          label: "結婚する",
          outcomes: [
            { probability: 0.5, text: "幸せな家庭を築いた！", effects: { happiness: 12, social: 8, wealth: -5 }, flag: "married", isHighlight: true },
            { probability: 0.3, text: "結婚生活は楽じゃないけど充実してる", effects: { happiness: 5, social: 5, wealth: -3 }, flag: "married" },
            { probability: 0.2, text: "価値観の違いに悩むことも...", effects: { happiness: -3, social: 3, wealth: -5 }, flag: "married" },
          ]
        },
        {
          label: "まだ結婚しない",
          outcomes: [
            { probability: 0.4, text: "自由を満喫！旅行やキャリアに集中", effects: { happiness: 8, ambition: 5, wealth: 5 } },
            { probability: 0.3, text: "独身でも充実してる", effects: { happiness: 5, wealth: 8 } },
            { probability: 0.3, text: "周りが次々と結婚して少し焦る...", effects: { happiness: -5, social: -3 } },
          ]
        }
      ]
    },
    {
      id: "career_change",
      ageRange: [28, 38],
      category: "career",
      text: "転職のチャンスが来た。今の仕事を変える？",
      description: "リスクもあるがリターンも大きい。",
      choices: [
        {
          label: "転職する",
          outcomes: [
            { probability: 0.4, text: "年収アップ！新しい環境は刺激的", effects: { wealth: 12, ambition: 8, happiness: 8 }, isHighlight: true },
            { probability: 0.3, text: "慣れるまで大変だったけど良い経験", effects: { intelligence: 5, ambition: 5, happiness: 3 } },
            { probability: 0.3, text: "思ったより合わなかった...でも学びはあった", effects: { happiness: -5, intelligence: 5 } },
          ]
        },
        {
          label: "今の会社に残る",
          outcomes: [
            { probability: 0.5, text: "昇進して管理職に！", effects: { wealth: 10, ambition: 5 }, flag: "manager" },
            { probability: 0.3, text: "安定した日々。悪くない", effects: { wealth: 5, happiness: 3 } },
            { probability: 0.2, text: "後輩に抜かれて焦る...", effects: { happiness: -5, ambition: -3 } },
          ]
        }
      ]
    },
    {
      id: "having_children",
      ageRange: [27, 38],
      category: "life",
      conditions: { hasFlag: "married" },
      text: "子供を持つかどうか、夫婦で話し合っている。",
      description: "新しい命、新しい責任。",
      choices: [
        {
          label: "子供を持つ",
          outcomes: [
            { probability: 0.5, text: "赤ちゃん誕生！人生で一番幸せな瞬間", effects: { happiness: 15, social: 5, wealth: -8, health: -3 }, flag: "parent", isHighlight: true },
            { probability: 0.3, text: "子育ては大変だけど成長を見るのが楽しい", effects: { happiness: 8, social: 5, wealth: -10 }, flag: "parent" },
            { probability: 0.2, text: "なかなか授からなくて辛かった...でも最後には", effects: { happiness: 5, wealth: -12, health: -5 }, flag: "parent" },
          ]
        },
        {
          label: "二人の生活を楽しむ",
          outcomes: [
            { probability: 0.5, text: "夫婦で趣味や旅行を楽しめた", effects: { happiness: 8, wealth: 5, social: 3 }, flag: "dinks" },
            { probability: 0.3, text: "キャリアに集中できた", effects: { ambition: 8, wealth: 8 } },
            { probability: 0.2, text: "たまに子供がいたら...と思うことも", effects: { happiness: -3 } },
          ]
        }
      ]
    },
    {
      id: "home_purchase",
      ageRange: [30, 40],
      category: "finance",
      text: "マイホームを買うか検討中。",
      description: "人生最大の買い物。",
      choices: [
        {
          label: "家を買う",
          outcomes: [
            { probability: 0.5, text: "夢のマイホーム！家族も喜んでいる", effects: { happiness: 10, wealth: -15, social: 3 }, flag: "homeowner", isHighlight: true },
            { probability: 0.3, text: "ローンは大変だけど資産になった", effects: { wealth: -10, ambition: 3 }, flag: "homeowner" },
            { probability: 0.2, text: "住宅ローンのプレッシャーがきつい...", effects: { wealth: -12, happiness: -5, health: -3 }, flag: "homeowner" },
          ]
        },
        {
          label: "賃貸のまま身軽でいる",
          outcomes: [
            { probability: 0.5, text: "転勤や転職も柔軟に対応できた", effects: { ambition: 5, happiness: 5 } },
            { probability: 0.3, text: "浮いたお金を投資に回せた", effects: { wealth: 8 } },
            { probability: 0.2, text: "家賃を払い続けるのもなかなか...", effects: { wealth: -5, happiness: -3 } },
          ]
        }
      ]
    },
    {
      id: "startup_chance",
      ageRange: [28, 40],
      category: "career",
      conditions: { minAmbition: 50 },
      text: "起業のチャンスが巡ってきた。飛び込む？",
      description: "リスクは大きいが、夢も大きい。",
      choices: [
        {
          label: "起業する！",
          outcomes: [
            { probability: 0.15, text: "大成功！会社が急成長して話題に", effects: { wealth: 25, ambition: 15, happiness: 15, social: 10 }, flag: "entrepreneur_success", isHighlight: true, rare: true },
            { probability: 0.35, text: "小さいけど自分の会社ができた", effects: { wealth: 5, ambition: 10, happiness: 8 }, flag: "entrepreneur" },
            { probability: 0.5, text: "3年で廃業...でも経験は宝", effects: { wealth: -15, happiness: -8, intelligence: 10, ambition: 5 } },
          ]
        },
        {
          label: "リスクを取らず現状維持",
          outcomes: [
            { probability: 0.5, text: "安定した日々。それも悪くない", effects: { happiness: 3, wealth: 5 } },
            { probability: 0.3, text: "やらなかった後悔が少し残る", effects: { happiness: -3, ambition: -5 } },
            { probability: 0.2, text: "代わりに別のチャンスを掴めた", effects: { wealth: 8, happiness: 5 } },
          ]
        }
      ]
    },
    {
      id: "adult_health_scare",
      ageRange: [30, 40],
      category: "health",
      text: "健康診断で要再検査の結果が...",
      description: "体のことを真剣に考える時期。",
      choices: [
        {
          label: "すぐ病院に行く",
          outcomes: [
            { probability: 0.5, text: "早期発見で大事に至らなかった！", effects: { health: 5, happiness: 5 } },
            { probability: 0.3, text: "生活習慣の改善を始めた。体が軽い", effects: { health: 10, happiness: 3 }, flag: "health_conscious" },
            { probability: 0.2, text: "治療が必要だったけど間に合った", effects: { health: -5, wealth: -5, happiness: -3 } },
          ]
        },
        {
          label: "まぁ大丈夫だろうと放置する",
          outcomes: [
            { probability: 0.4, text: "案の定大丈夫だった", effects: {} },
            { probability: 0.3, text: "後で悪化して大変なことに...", effects: { health: -15, wealth: -10, happiness: -10 }, isHighlight: true },
            { probability: 0.3, text: "数年後に症状が出て後悔", effects: { health: -10, happiness: -5 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 中年期 (41-60歳)
  // ============================================
  middle_age: [
    {
      id: "midlife_crisis",
      ageRange: [41, 50],
      category: "life",
      text: "ミッドライフクライシス。人生これでよかったのか？",
      description: "人生の折り返し地点。",
      choices: [
        {
          label: "新しいことに挑戦する",
          outcomes: [
            { probability: 0.3, text: "趣味が高じて第二のキャリアに！", effects: { happiness: 12, ambition: 10 }, flag: "second_career", isHighlight: true },
            { probability: 0.4, text: "マラソンを始めて心身ともに元気に", effects: { health: 10, happiness: 8 } },
            { probability: 0.3, text: "散財してしまった...高い車買っちゃった", effects: { wealth: -10, happiness: 5 } },
          ]
        },
        {
          label: "今ある幸せを大切にする",
          outcomes: [
            { probability: 0.5, text: "家族との時間を大切にして穏やかな日々", effects: { happiness: 8, social: 5 } },
            { probability: 0.3, text: "改めて感謝の気持ちが湧いた", effects: { happiness: 10, social: 8 }, isHighlight: true },
            { probability: 0.2, text: "このままでいいのか...モヤモヤは続く", effects: { happiness: -5, ambition: -3 } },
          ]
        }
      ]
    },
    {
      id: "children_leaving",
      ageRange: [45, 55],
      category: "life",
      conditions: { hasFlag: "parent" },
      text: "子供が巣立つ時期が来た。",
      description: "空の巣症候群？それとも第二の青春？",
      choices: [
        {
          label: "子供の応援に全力を注ぐ",
          outcomes: [
            { probability: 0.5, text: "子供が立派に成長した！誇らしい", effects: { happiness: 12, social: 5 }, isHighlight: true },
            { probability: 0.3, text: "子離れが大変...でも必要なこと", effects: { happiness: -3, social: -3 } },
            { probability: 0.2, text: "子供と大人同士の関係になれた", effects: { social: 8, happiness: 8 } },
          ]
        },
        {
          label: "自分の人生を取り戻す",
          outcomes: [
            { probability: 0.5, text: "昔やりたかったことに再挑戦！", effects: { happiness: 10, ambition: 8 } },
            { probability: 0.3, text: "夫婦二人の生活を楽しめるように", effects: { happiness: 8, social: 5 } },
            { probability: 0.2, text: "久しぶりの自由にちょっと戸惑う", effects: { happiness: 3 } },
          ]
        }
      ]
    },
    {
      id: "parent_care",
      ageRange: [45, 60],
      category: "life",
      text: "親の介護問題が出てきた。",
      description: "避けては通れない現実。",
      choices: [
        {
          label: "自分で介護する",
          outcomes: [
            { probability: 0.4, text: "大変だけど親との最後の時間を大切にできた", effects: { happiness: -5, health: -8, social: 5 }, isHighlight: true },
            { probability: 0.3, text: "仕事と介護の両立は想像以上にきつい", effects: { health: -10, happiness: -8, wealth: -5 } },
            { probability: 0.3, text: "家族で助け合って乗り越えた", effects: { social: 8, happiness: -3, health: -5 } },
          ]
        },
        {
          label: "施設やサービスを利用する",
          outcomes: [
            { probability: 0.5, text: "プロに任せて安心。定期的に会いに行く", effects: { wealth: -8, happiness: 3 } },
            { probability: 0.3, text: "罪悪感があるけど、これが最善の選択", effects: { wealth: -10, happiness: -3 } },
            { probability: 0.2, text: "良い施設が見つかって親も楽しそう", effects: { wealth: -8, happiness: 5, social: 3 } },
          ]
        }
      ]
    },
    {
      id: "career_peak",
      ageRange: [42, 55],
      category: "career",
      text: "キャリアの頂点が見えてきた。",
      description: "ここからどう進む？",
      choices: [
        {
          label: "さらに上を目指す",
          outcomes: [
            { probability: 0.3, text: "役員に抜擢された！", effects: { wealth: 15, ambition: 10, social: 5 }, flag: "executive", isHighlight: true },
            { probability: 0.4, text: "業界で名の知れた存在に", effects: { wealth: 10, ambition: 8, social: 8 } },
            { probability: 0.3, text: "ストレスで体を壊しかけた", effects: { wealth: 8, health: -10, happiness: -8 } },
          ]
        },
        {
          label: "ゆったりペースに切り替える",
          outcomes: [
            { probability: 0.5, text: "後進の育成にやりがいを見出した", effects: { social: 8, happiness: 8 } },
            { probability: 0.3, text: "趣味の時間が増えて人生が豊かに", effects: { happiness: 10, health: 5 } },
            { probability: 0.2, text: "収入は減ったけど心は満たされた", effects: { wealth: -5, happiness: 8 } },
          ]
        }
      ]
    },
    {
      id: "big_investment",
      ageRange: [45, 58],
      category: "finance",
      text: "まとまったお金がある。どう運用する？",
      description: "老後資金も考えないと。",
      choices: [
        {
          label: "不動産投資をする",
          outcomes: [
            { probability: 0.3, text: "不動産王の仲間入り！不労所得が入る", effects: { wealth: 15, happiness: 8 }, flag: "real_estate", isHighlight: true },
            { probability: 0.4, text: "家賃収入で安定した副収入", effects: { wealth: 8 } },
            { probability: 0.3, text: "空室と修繕費で赤字に...", effects: { wealth: -12, happiness: -8 } },
          ]
        },
        {
          label: "堅実に貯蓄・運用する",
          outcomes: [
            { probability: 0.5, text: "着実に老後資金が貯まっていく", effects: { wealth: 8, happiness: 3 } },
            { probability: 0.3, text: "十分な資産形成ができた", effects: { wealth: 10, happiness: 5 } },
            { probability: 0.2, text: "インフレで実質目減り...もっと攻めればよかった", effects: { wealth: -3, happiness: -3 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // 老年期 (61歳〜)
  // ============================================
  elderly: [
    {
      id: "retirement",
      ageRange: [60, 67],
      category: "career",
      text: "定年退職の時期。セカンドライフをどう過ごす？",
      description: "長い労働生活が終わる。",
      choices: [
        {
          label: "まだまだ働く",
          outcomes: [
            { probability: 0.4, text: "経験を活かして顧問として活躍", effects: { wealth: 8, social: 5, ambition: 5, happiness: 5 } },
            { probability: 0.3, text: "シルバー人材として地域に貢献", effects: { social: 8, happiness: 8 } },
            { probability: 0.3, text: "体がついていかない...少しセーブしよう", effects: { health: -5, wealth: 3 } },
          ]
        },
        {
          label: "趣味や旅行を楽しむ",
          outcomes: [
            { probability: 0.5, text: "世界一周旅行！夢だったことを実現", effects: { happiness: 15, wealth: -8 }, isHighlight: true },
            { probability: 0.3, text: "園芸や釣りでのんびり過ごす", effects: { happiness: 10, health: 5 } },
            { probability: 0.2, text: "暇すぎて逆に辛い...", effects: { happiness: -5, health: -3 } },
          ]
        }
      ]
    },
    {
      id: "grandchildren",
      ageRange: [58, 75],
      category: "life",
      conditions: { hasFlag: "parent" },
      text: "孫が生まれた！",
      description: "新しい命に癒される。",
      choices: [
        {
          label: "孫の世話を積極的にする",
          outcomes: [
            { probability: 0.5, text: "孫と過ごす時間が生きがいに", effects: { happiness: 15, social: 8, health: 3 }, isHighlight: true },
            { probability: 0.3, text: "子供夫婦に感謝されて嬉しい", effects: { happiness: 10, social: 10 } },
            { probability: 0.2, text: "体力的にキツいけど楽しい", effects: { happiness: 8, health: -5, social: 5 } },
          ]
        },
        {
          label: "適度な距離を保つ",
          outcomes: [
            { probability: 0.5, text: "たまに会うのがちょうどいい", effects: { happiness: 8, social: 3 } },
            { probability: 0.3, text: "自分の時間も大切にできた", effects: { happiness: 5, health: 3 } },
            { probability: 0.2, text: "もう少し関わりたかったかも", effects: { happiness: -3 } },
          ]
        }
      ]
    },
    {
      id: "health_major",
      ageRange: [65, 80],
      category: "health",
      text: "大きな病気が見つかった。",
      description: "人生の試練。",
      choices: [
        {
          label: "前向きに治療に取り組む",
          outcomes: [
            { probability: 0.4, text: "治療成功！まだまだ元気でいられる", effects: { health: -5, happiness: 5, wealth: -8 }, isHighlight: true },
            { probability: 0.4, text: "闘病生活は辛いけど家族の支えが心強い", effects: { health: -10, happiness: -5, social: 8, wealth: -10 } },
            { probability: 0.2, text: "完全には治らないけど、付き合っていく", effects: { health: -15, happiness: -3, wealth: -8 } },
          ]
        },
        {
          label: "残りの時間を自分らしく過ごす",
          outcomes: [
            { probability: 0.4, text: "やりたかったことを全部やった", effects: { happiness: 10, wealth: -5, health: -10 }, isHighlight: true },
            { probability: 0.3, text: "家族との時間を大切に過ごした", effects: { happiness: 8, social: 10, health: -12 } },
            { probability: 0.3, text: "後悔はない。いい人生だった", effects: { happiness: 5, health: -15 }, isHighlight: true },
          ]
        }
      ]
    },
    {
      id: "life_reflection",
      ageRange: [70, 85],
      category: "life",
      text: "人生を振り返って。あなたにとって大切だったのは？",
      description: "長い人生の集大成。",
      choices: [
        {
          label: "人とのつながり",
          outcomes: [
            { probability: 0.5, text: "大勢の人に囲まれて幸せな晩年", effects: { happiness: 10, social: 10 }, isHighlight: true },
            { probability: 0.3, text: "感謝の手紙をもらって涙が出た", effects: { happiness: 12, social: 8 }, isHighlight: true },
            { probability: 0.2, text: "もっと大切にすればよかった人もいる", effects: { happiness: 3, social: 3 } },
          ]
        },
        {
          label: "自分のやりたいことをやったこと",
          outcomes: [
            { probability: 0.5, text: "後悔のない、自分だけの人生だった", effects: { happiness: 12, ambition: 5 }, isHighlight: true },
            { probability: 0.3, text: "自伝を書いてみた。けっこう面白い人生だった", effects: { happiness: 8, intelligence: 5 }, flag: "autobiography" },
            { probability: 0.2, text: "まだまだやりたいことがある！", effects: { ambition: 10, happiness: 8 } },
          ]
        }
      ]
    },
  ],

  // ============================================
  // ランダムイベント（突発・選択肢なし）
  // ============================================
  random: [
    {
      id: "random_lottery",
      ageRange: [20, 70],
      probability: 0.02,
      text: "宝くじが当たった！",
      effects: { wealth: 20, happiness: 15 },
      isHighlight: true,
      rare: true,
    },
    {
      id: "random_accident",
      ageRange: [16, 70],
      probability: 0.03,
      text: "交通事故に遭ってしまった...",
      effects: { health: -15, happiness: -10, wealth: -5 },
      isHighlight: true,
    },
    {
      id: "random_inheritance",
      ageRange: [30, 60],
      probability: 0.05,
      text: "遠い親戚から思わぬ遺産が！",
      effects: { wealth: 15, happiness: 5 },
      isHighlight: true,
      rare: true,
    },
    {
      id: "random_natural_disaster",
      ageRange: [0, 80],
      probability: 0.04,
      text: "大地震が発生。家は無事だが生活が変わった。",
      effects: { happiness: -8, wealth: -5, social: 5 },
      isHighlight: true,
    },
    {
      id: "random_viral",
      ageRange: [15, 50],
      probability: 0.03,
      text: "何気ないSNS投稿がバズった！",
      effects: { social: 10, happiness: 8 },
      isHighlight: false,
      rare: true,
    },
    {
      id: "random_pet_death",
      ageRange: [10, 60],
      probability: 0.05,
      conditions: { hasFlag: "pet_lover" },
      text: "大切なペットが虹の橋を渡った...",
      effects: { happiness: -10, social: -3 },
      isHighlight: true,
    },
    {
      id: "random_reunion",
      ageRange: [25, 60],
      probability: 0.06,
      text: "同窓会で懐かしい顔ぶれと再会！",
      effects: { happiness: 8, social: 8 },
      isHighlight: false,
    },
    {
      id: "random_bonus",
      ageRange: [25, 55],
      probability: 0.08,
      text: "会社の業績が良くてボーナスが倍！",
      effects: { wealth: 8, happiness: 8 },
      isHighlight: false,
    },
    {
      id: "random_pandemic",
      ageRange: [20, 70],
      probability: 0.03,
      text: "パンデミック発生。生活が一変した。",
      effects: { social: -8, happiness: -5, health: -3 },
      isHighlight: true,
    },
    {
      id: "random_talent_discovered",
      ageRange: [20, 50],
      probability: 0.04,
      text: "思わぬ才能が見つかった！",
      effects: { intelligence: 8, happiness: 10, ambition: 8 },
      isHighlight: true,
      rare: true,
    },
  ],
};
