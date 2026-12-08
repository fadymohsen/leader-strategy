const en = {
  // ── Metadata ──────────────────────────────────────────────────────────────
  meta: {
    siteName: "Leader Strategies",
    tagline: "Make Your Work a Center for Your Mission",
    description:
      "A leader-led movement within the Spiritual Service and Leadership Training Organization in Egypt — building influential leaders from Cairo to Alexandria, Minya to Assiut and Tanta, through specialized professional groups.",
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  resources: {
    headline: "Resources",
    intro: "Videos and articles to help you grow.",
    videos: [] as string[],
    items: [] as ResourceItem[],
    gallery: [] as string[],
    files: [] as ResourceFile[],
    pages: [
      { slug: "art-of-leadership", title: "The Art of Leadership" },
      { slug: "home-builders", title: "Home Builders Series" },
      { slug: "art-of-marriage", title: "The Art of Marriage" },
      { slug: "christian-theology", title: "Christian Theology" },
      { slug: "raising-children", title: "Raising Children" },
      { slug: "other-resources", title: "Other Resources" },
    ] as SubService[],
  },

  nav: {
    brandName: "",
    home: "Home",
    about: "About",
    services: "Sectors",
    news: "News",
    courses: "Courses",
    contact: "Contact",
    resources: "Resources",
    donate: "Join Us",
    langSwitch: "العربية",
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    description:
      "Leader Strategies is a leader-led movement and one of the sectors of the Spiritual Service and Leadership Training Organization in Egypt. Our goal is to build a movement of influential leaders across the country.",
    quickLinks: "Quick Links",
    contact: "Contact Us",
    address: "Cairo, Egypt — also operating in Minya, Assiut, Alexandria & Tanta",
    email: "info@leaderstrategies.org",
    phone: "+20 2 1234 5678",
    rights: "All rights reserved.",
    madeWith: "Made with faith and love.",
  },

  // ── Home Page ─────────────────────────────────────────────────────────────
  home: {
    hero: {
      brandName: "Leader Strategies",
      badge: "Spiritual Service & Leadership Training — Egypt",
      headline: "We Develop People...\nand Equip Them to Influence",
      subheadline:
        "We help believers discover their calling to influence, transforming their workplaces into real spaces for witness, service, and change-making.",
      cta: "Our Services",
      ctaSecondary: "About Us",
    },
    stats: [
      { value: "50+", label: "Years of Ministry" },
      { value: "5", label: "Cities Across Egypt" },
      { value: "5", label: "Specialized Ministries" },
      { value: "100+", label: "Influential Leaders" },
    ],
    mission: {
      badge: "Our Mission",
      headline: "Equipping Influential Leaders",
      body: "Equipping believers to be influential leaders in their fields of work, capable of serving those around them, building influential relationships, and representing Christ in their professional and community environments.",
      cta: "About Us",
    },
    pillars: {
      badge: "How We Build Leaders",
      tagline: "Empowering Leaders to Impact Society",
      intro: "The Influential Leaders Ministry is one of the ministries of the Spiritual Service and Leadership Training Organization, affiliated with Campus Crusade for Christ International. We believe every job and field is a true mission field, and that influential leadership is built on a solid foundation and holistic vision. We dedicate our efforts to developing leaders across three core pillars:",
      items: [
        {
          title: "Spiritual Formation",
          desc: "Deepening your relationship with God, reflecting in values, decisions, and relationships to become a living witness in your environment.",
        },
        {
          title: "Professional Development",
          desc: "Equipping leaders with practical skills and specialized knowledge that enhance their excellence and effectiveness.",
        },
        {
          title: "Personal Growth",
          desc: "Developing leadership character, maturity, and emotional balance to lead with wisdom and face challenges with confidence.",
        },
      ],
      goal: "We achieve this comprehensive development through discipleship groups, leadership schools, and advanced training programs, with the goal of turning every workplace into a true space for service and impact.",
    },
    services: {
      headline: "Our Professional Communities: Where Do We Serve?",
      sub: "We believe every field is a mission field; therefore, we provide targeted programs and development tailored to each sector:",
      readMore: "Read more / Details",
      items: [
        {
          icon: "🎓",
          title: "Graduates Ministry (Youth at the Beginning of the Journey)",
          desc: "We accompany new graduates in the transition from study to the labor market, helping them discover their identity and mission in professional life.",
        },
        {
          icon: "🏥",
          title: "Healthcare & Medical Professionals Ministry",
          desc: "We prepare doctors and healthcare workers to unite compassion, ethical integrity, and emotional resilience while serving patients.",
        },
        {
          icon: "⚖️",
          title: "Lawyers & Legal Professionals Ministry (FLAG)",
          desc: "We build legal professionals and justice-makers who stand firm for truth and integrity in the courts and halls of law.",
        },
        {
          icon: "🏫",
          title: "Teachers & Educators Ministry",
          desc: "We empower educators and teachers to be 'leaders in the classroom' and influencers in the lives of future generations, not merely conduits of curricula.",
        },
        {
          icon: "💼",
          title: "Business Leaders & Entrepreneurs Ministry",
          desc: "We support business leaders and entrepreneurs in leading their enterprises with a kingdom vision anchored in integrity, excellence, and community impact.",
        },
      ],
      cta: "Explore Our Services",
    },
    cta: {
      headline: "Empowering Leaders... to Transform Society",
      body: "We equip and develop leaders spiritually, professionally, and personally, so they discover God's calling in their workplaces and become a light and a real source of influence.",
      donate: "Join the Movement",
      volunteer: "Contact Us",
    },
  },

  // ── About Page ────────────────────────────────────────────────────────────
  about: {
    hero: {
      badge: "About Us",
      headline: "Influential Leaders Ministry",
      sub: "A strategy of the Spiritual Service and Leadership Training Organization, working from Cairo to Alexandria, Minya to Assiut and Tanta.",
    },
    story: {
      headline: "Who We Are",
      body1:
        "The Influential Leaders Ministry is a strategy of the Spiritual Service and Leadership Training Organization in Egypt, aiming to help believers discover their calling to influence and transform their workplaces into real spaces for witness, service, and change-making. We believe that a believer's influence is not limited to church or spiritual activities, but extends to every place God has placed them.",
      body2:
        "A teacher can be influential among fellow teachers and students, a doctor can be a witness for Christ among physicians and patients, an engineer among colleagues, a business leader in their work environment — every believer can use their position, relationships, and gifts to make a difference in the lives of others. Therefore, we seek to equip and train leaders and believers to live out their faith in an influential and effective way within their professional communities, through character building, developing leadership skills, growing the ability to communicate and influence, and connecting faith to daily life and work. We don't just want believers to have a presence in the workplace — we want them to have a clear impact through their workplace.",
    },
    mission: {
      headline: "Mission, Vision & Slogan",
      mission: {
        title: "Our Mission",
        body: "Equipping believers to be influential leaders in their fields of work, capable of serving those around them, building influential relationships, and representing Christ in their professional and community environments.",
      },
      vision: {
        title: "Our Vision",
        body: "To see influential believers living out their calling in every sphere of society, using their work, relationships, and leadership positions as a means for service, witness, and building others up.",
      },
    },
    values: [
      {
        icon: "💡",
        title: "Influence",
        desc: "The Christian leader does not live for himself but to influence — impacting their profession and community for Christ.",
      },
      {
        icon: "🧭",
        title: "Integrity",
        desc: "Leadership begins with character — building leaders whose inner life matches their public witness.",
      },
      {
        icon: "📖",
        title: "Wisdom",
        desc: "Making decisions with a biblical spirit — rooted in Scripture and guided by the Holy Spirit.",
      },
      {
        icon: "🤝",
        title: "Service",
        desc: "The leader serves before he leads — following the model of Christ the servant-leader.",
      },
      {
        icon: "🌱",
        title: "Empowerment",
        desc: "The leader makes leaders — every trained leader becomes a leader-maker who multiplies the movement.",
      },
    ],
    stats: [
      { value: "50+", label: "Years of Ministry" },
      { value: "5", label: "Cities" },
      { value: "25+", label: "Active Groups" },
      { value: "5", label: "Professional Sectors" },
    ],
    slogan: {
      title: "Our Slogan",
      body: '"Make your workplace a center for your mission"',
      desc: "We believe your workplace is not just a place to earn a living — it becomes the place God has called you to serve, to witness, to influence, to build, and to be a blessing to others.",
    },
    valuesHeadline: "Core Values",
    structure: {
      title: "Matrix Structure",
      explanation: "Our structure operates on two integrated dimensions for maximum impact",
      geo: "Geographic dimension: Governorates",
      sector: "Sectoral dimension: Professional categories",
    },
    sectorSectionTitle: "Professional Sectors We Serve",
    cityBoardTitle: "City Board",
    photoAlt: {
      communityGathering: "A community gathering bringing religious and civic leaders together with the movement",
      boardTeam: "Group portrait of the Leader Strategies team and board",
      cityGathering: "Movement leaders at a city gathering",
    },
    team: {
      headline: "Board of Leader Strategies",
      sub: "Dedicated leaders guiding the movement",
      members: [
        {
          name: "Majed Girgis",
          role: "Board Member",
          bio: "Key leader in the Leader Strategies movement.",
        },
        {
          name: "Anan Awad",
          role: "Board Member",
          bio: "Strategic leadership and vision development.",
        },
        {
          name: "Ihab Ezzat",
          role: "Social Media & Board",
          bio: "Leading digital outreach and content strategy.",
        },
        {
          name: "Lucas Fawzy",
          role: "Assiut City Leader",
          bio: "Overseeing the Leader Strategies movement in Assiut.",
        },
        {
          name: "Ihab Samuel",
          role: "Minya City Leader",
          bio: "Leading spiritual groups and training in Minya.",
        },
        {
          name: "Alaa Wahba",
          role: "Cairo City Leader",
          bio: "Developing influential leaders across Cairo, from Heliopolis to Maadi.",
        },
        {
          name: "Mira Halim",
          role: "Alexandria City Leader",
          bio: "Pioneering the movement in Alexandria, from Sidi Gaber to Smouha.",
        },
      ],
    },
  },

  // ── Services Page ─────────────────────────────────────────────────────────
  services: {
    hero: {
      badge: "Our Services",
      headline: "We Develop People... and Equip Them to Influence Their Fields",
      sub: "In the Influential Leaders Ministry, we believe every professional field represents an opportunity for mission and influence. That's why we designed specialized programs suited to each category, combining spiritual growth, personal development, professional training, relationship building, and discovering opportunities for service and impact.",
    },
    intro: "Our goal is not just for a person to become more successful at work, but to become more influential among the people around them through their work.",
    items: [
      {
            icon: "🎓",
            title: "Graduates Ministry (Youth at the Beginning of the Journey)",
            intro: "We accompany new graduates in the transition from study to the labor market, helping them discover their identity and mission in professional life.",
            sections: [
                  {
                        title: "Methodology (Spiritual, Professional, Psychological)",
                        desc: "An integrated framework that accompanies graduates from day one:",
                        points: [
                              "Spiritually: Establishing the concept of 'work as worship and mission' and building a solid ethical compass from day one.",
                              "Professionally: Providing competitive skills training (communication, time management, career planning) to excel early in the journey.",
                              "Psychologically: Providing emotional support to face uncertainty and real-world adjustment after graduation with confidence."
                        ]
                  },
                  {
                        title: "Conferences and Leadership Schools",
                        desc: "Specialized programs to sharpen young leaders:",
                        points: [
                              "ECHO Conference: The national annual graduates conference; a vital opportunity for youth across Egypt to network and exchange experiences with strategic spiritual, professional, and personal training.",
                              "Lead Up School: A specialized school for deep leadership and spiritual formation."
                        ]
                  },
                  {
                        title: "Discipleship Groups & Missional Activities",
                        desc: "Ongoing support and vibrant community:",
                        points: [
                              "Regular discipleship groups in each governorate for ongoing spiritual and personal growth.",
                              "Periodic gatherings in each governorate addressing systematic topics tailored to youth challenges.",
                              "Sports and missional events: Regular athletic activities and trips where relationships are built, creating an encouraging community environment to share faith practically."
                        ]
                  },
                  {
                        title: "Targeted Curricula and Topics",
                        desc: "Tailored content touching real needs:",
                        points: [
                              "Structured curricula and study series designed to address the realistic psychological, personal, and professional challenges faced by youth entering the marketplace."
                        ]
                  }
            ],
            goal: "To help graduates start their careers with strong skills, mature character, clear vision, and faith capable of influencing wherever God places them.",
            tags: [
                  "University Graduates",
                  "Lead Up",
                  "ECHO",
                  "Leader Impact Next"
            ]
      },
      {
            icon: "🏥",
            title: "Healthcare & Medical Professionals Ministry",
            intro: "We prepare doctors and healthcare workers to unite compassion, ethical integrity, and emotional resilience while serving patients.",
            sections: [
                  {
                        title: "Methodology (Spiritual, Professional, Psychological)",
                        desc: "Holistic care for healthcare practitioners:",
                        points: [
                              "Spiritually: Reclaiming the missional dimension of medicine as a Christ-centered healing and caring ministry.",
                              "Professionally: Developing medical leadership, team governance, and empathetic communication with patients and families.",
                              "Psychologically: Offering equal emotional support to address burnout and the pressures of critical and urgent care."
                        ]
                  },
                  {
                        title: "Training Programs and Activities",
                        desc: "Specialized forums and communities for physicians:",
                        points: [
                              "Annual Medical Conference: A gathering bringing medical professionals together to share experiences and discuss ethical and professional challenges.",
                              "Burnout Support Meetings: Periodic spaces providing emotional resilience and balance in high-stress clinical environments.",
                              "Spiritual Discipleship Groups: Cohorts dedicated to spiritual building and unlocking service opportunities in healthcare."
                        ]
                  }
            ],
            goal: "For doctors to excel in their practice, be emotionally grounded, and serve as reflections of Christ's compassion and healing.",
            tags: [
                  "Healthcare",
                  "Medical Leadership",
                  "Medical Strategy"
            ]
      },
      {
            icon: "⚖️",
            title: "Lawyers & Legal Professionals Ministry (FLAG)",
            intro: "We aspire to build a generation of lawyers who combine spiritual maturity, professional excellence, and ethical integrity, to be witnesses for Christ through their profession and leaders who advance justice, serve others, and make a sustainable impact on society.",
            sections: [
                  {
                        title: "Service Pillars",
                        desc: "We accompany lawyers on an integrated journey of growth, helping them discover their identity and calling in Christ, excel in their profession, and influence their professional and community circles.",
                        points: [
                              "Spiritual and Personal Growth: Helping lawyers build a deep relationship with God, grow in spiritual maturity, and shape their character according to biblical principles.",
                              "Professional Excellence and Integrity: Enabling lawyers to practice with competence and responsibility, establishing the values of truth, justice, and honesty.",
                              "Leadership and Influence: Preparing lawyers to be influential leaders in their offices, institutions, and communities, by developing leadership and communication skills."
                        ]
                  },
                  {
                        title: "Programs and Activities",
                        desc: "Practical initiatives to support lawyers in their growth journey:",
                        points: [
                              "Community of Lawyers and Legal Leaders: Regular gatherings for spiritual growth, exchanging experiences, and discussing the challenges of leadership and legal work.",
                              "Discipleship and Spiritual Accompaniment Groups: Small groups providing a safe environment for growth in faith, sharing, and mutual accountability.",
                              "Leader Development Program: A path to prepare lawyers who can lead initiatives, serve colleagues, and contribute to raising a new generation of leaders."
                        ]
                  }
            ],
            goal: "For lawyers to grow in their relationship with Christ, increase in maturity, integrity, and excellence in their profession, and move from being mere recipients of the ministry to leaders and disciples who make disciples, influencing their colleagues, institutions, and society, for the glory of God and the good of humanity.",
            tags: [
                  "Legal",
                  "Lawyers",
                  "FLAG",
                  "Justice & Integrity"
            ]
      },
      {
            icon: "🏫",
            title: "Teachers & Educators Ministry",
            intro: "We empower educators and teachers to be 'leaders in the classroom' and influencers in the lives of future generations, not merely conduits of curricula.",
            sections: [
                  {
                        title: "Methodology (Spiritual, Professional, Psychological)",
                        desc: "Empowering educators across every facet of their educational calling:",
                        points: [
                              "Spiritually: Seeing education as a divine calling to build human lives and instill values quietly yet powerfully.",
                              "Professionally: Advancing modern teaching tools, smart classroom management, and emotional/pedagogical intelligence.",
                              "Psychologically: Cultivating patience and mental balance to navigate institutional pressures and diverse student behaviors."
                        ]
                  },
                  {
                        title: "Training Programs and Activities",
                        desc: "Continuous growth and workshops for educators:",
                        points: [
                              "Educators & Leaders Forum: Training days and conferences focused on honing the teacher's role as a leader and mentor.",
                              "Skill & Pedagogical Workshops: Courses in modern classroom engagement and constructive interaction with different student groups.",
                              "Discipleship Cohorts & Regular Meetings: Ongoing spiritual and personal follow-up to sustain teachers' passion and resilience."
                        ]
                  }
            ],
            goal: "To see educators and leaders living their calling with excellence, making a profound difference in tomorrow's generations.",
            tags: [
                  "Educators",
                  "Education",
                  "School Leadership",
                  "ISP"
            ]
      },
      {
            icon: "💼",
            title: "Business Leaders & Entrepreneurs Ministry",
            intro: "We support business leaders and entrepreneurs in leading their enterprises with a kingdom vision anchored in integrity, excellence, and community impact.",
            sections: [
                  {
                        title: "Methodology (Spiritual, Professional, Psychological)",
                        desc: "Strategic empowerment for investors and business executives:",
                        points: [
                              "Spiritually: Transforming corporate environments into centers of mission through faithful capital stewardship and God-honoring business ethics.",
                              "Professionally: Providing executive leadership training in organizational governance, strategic decision-making, and high-impact social investments.",
                              "Psychologically: Offering confidential support spaces to navigate executive isolation, market risks, and high-stakes choices with calm assurance."
                        ]
                  },
                  {
                        title: "Training Programs and Activities",
                        desc: "Executive forums and workshops for founders and leaders:",
                        points: [
                              "Business Leaders Forum: Regular gatherings and an annual conference exploring faith values in business and corporate leadership.",
                              "Strategic Leadership Workshops: Executive programs encouraging ethical investment and team empowerment.",
                              "Executive Discipleship & Support Cohorts: Confidential spaces supporting leaders through difficult choices and market strains."
                        ]
                  }
            ],
            goal: "To see businesses operated with the highest standards of integrity, serving as beacons of prosperity and societal blessing.",
            tags: [
                  "Business Leaders",
                  "Enterprises",
                  "Leader Impact"
            ]
      }
],
    goalLabel: "Our Goal",
    seeMore: "See more",
    leadershipSchool: {
      badge: "Leadership School",
      headline: "Leadership School",
      sub: "A cross-sector program that gathers leaders from across Egypt for deep training in spiritual, personal, and professional growth.",
      about: "The Leadership School brings together leaders from all professional sectors for an intensive program focused on character formation, vision, and leadership excellence.",
      sections: [
        { title: "Spiritual Formation", desc: "Deep immersion in spiritual disciplines and biblical leadership foundations that shape the leader's inner life." },
        { title: "Leadership Skills", desc: "Practical training in communication, vision-casting, decision-making, and team-building." },
        { title: "City Networking", desc: "Connect and build relationships with leaders from Cairo, Minya, Assiut, Alexandria, and Tanta." },
        { title: "Strategic Vision", desc: "Cast vision and plan the next chapter of the movement together — sector by sector, city by city." },
      ],
      goal: "To develop mature, vision-driven leaders equipped to impact their sectors and cities with kingdom influence — building the next generation of the movement.",
    },
    cta: {
      headline: "Ready to Join Your Professional Group?",
      body: "Make your workplace a center for your mission — join the movement today.",
      link: "Get in Touch",
    },
    sharedVision: {
      headline: "Our Shared Vision",
      intro: "Despite the different fields, all our programs share one goal: to help believers live out their faith wherever God has placed them.",
      points: [
        "The teacher serves in the school.",
        "The doctor serves in the hospital and clinic.",
        "The lawyer leads a spiritual movement in courtrooms and offices.",
        "The business leader serves in their company and community.",
        "The graduate begins their mission from day one at work.",
      ],
    },
  },

  // ── News Page ─────────────────────────────────────────────────────────────
  news: {
    hero: {
      badge: "News & Stories",
      headline: "Stories of Impact & Transformation",
      sub: "Updates from the Leader Strategies movement, from Cairo to Alexandria, Minya to Assiut and Tanta.",
    },
    readMore: "Read more",
    filters: {
      all: "All",
      graduates: "Graduates",
      doctors: "Doctors",
      lawyers: "Lawyers",
      teachers: "Teachers",
      business: "Business Professionals",
      media: "Media",
    },
    servicesCta: {
      headline: "Explore Our Services",
      body: "Each ministry is designed for your professional field — building leaders who influence their world for Christ.",
      link: "View All Services",
    },
    forum: {
      badge: "Lawyers Conference",
      headline: "Moments from the Lawyers Conference",
      desc: "The Lawyers Conference — building a generation of influential legal professionals for justice and integrity",
    },
    gallery: {
      strategyTeam: "Leader Strategies team",
      leadershipSchool: "Leadership School",
      gardenParticipants: "Participants in the garden",
      teachersWorkshop: "ISP Teachers workshop — Developing the Classroom Learning Environment",
      forumAudience: "Forum audience",
      palmGarden: "Group photo in the palm garden",
    },
    newsletter: {
      headline: "Subscribe to Our Newsletter",
      desc: "Get the latest stories of service and impact delivered to your inbox.",
    },
    articles: [
      {
        date: "March 2026",
        category: "Lawyers Conference",
        sector: "lawyers",
        slug: "lawyers",
        title: "Lawyers Conference Brings Together Legal Professionals from Across Egypt",
        excerpt:
          "The Lawyers Conference gathered Christian lawyers and legal professionals from multiple governorates for days of training, spiritual growth, and professional development. They discussed the challenges of the legal profession and how to be witnesses for Christ in courtrooms and law offices.",
      },
      {
        date: "February 2026",
        category: "Leadership School",
        sector: "graduates",
        slug: "leadership-school",
        title: "Leadership School Gathers Leaders from Across Egypt",
        excerpt:
          "Leaders from Cairo, Minya, Assiut, Alexandria, and Tanta gathered for the Leadership School — training, building, and casting vision for the movement's next chapter.",
      },
      {
        date: "January 2026",
        category: "ISP — Teachers",
        sector: "teachers",
        slug: "isp",
        title: "Teacher-Leaders Training Program Completes 3rd Cohort",
        excerpt:
          "20 educators completed the ISP leadership track, equipped to transform their schools into centers of influence and mission.",
      },
      {
        date: "December 2025",
        category: "Leader Impact Next",
        sector: "graduates",
        slug: "leader-impact-next",
        title: "50 Graduates Join Leader Impact Next Groups",
        excerpt:
          "Fifty recent university graduates joined specialized Leader Impact Next groups across three cities, beginning their journey of professional and spiritual development.",
      },
    ],
  },

  // ── Courses Page ──────────────────────────────────────────────────────────
  courses: {
    hero: {
      badge: "Training & Courses",
      headline: "Equipping Leaders for Kingdom Impact",
      sub: "Faith-based leadership training programs designed for professionals — developing spiritual depth, character, and strategic influence.",
    },
    topicsLabel: "Topics",
    items: [
      {
        icon: "✝️",
        level: "Foundation",
        duration: "8 Weeks",
        title: "Biblical Leadership Foundations",
        desc: "A comprehensive introduction to Christian leadership — covering the five core values of Leader Strategies: Influence, Integrity, Wisdom, Service, and Empowerment.",
        topics: ["Servant Leadership", "Biblical Integrity", "Wisdom in Decision-Making", "Multiplying Leaders"],
      },
      {
        icon: "💡",
        level: "Intermediate",
        duration: "10 Weeks",
        title: "Leader Impact — Professionals Track",
        desc: "Designed for business leaders and managers. Explore how to integrate faith into your leadership culture, build teams with kingdom values, and make your workplace a center of mission.",
        topics: ["Faith & Work Integration", "Team Culture", "Kingdom Business", "Influence at Work"],
      },
      {
        icon: "🏫",
        level: "Foundation",
        duration: "6 Weeks",
        title: "ISP — Leadership in Education",
        desc: "The educator's leadership track. Discover how to transform your classroom and school into a mission center, lead colleagues with character, and invest in the next generation.",
        topics: ["Classroom Mission", "Character Formation", "School Leadership", "Teacher Influence"],
      },
      {
        icon: "⚖️",
        level: "Intermediate",
        duration: "8 Weeks",
        title: "FLAG — Faith & Law",
        desc: "For Christian lawyers and legal professionals. Learn to navigate your field with biblical justice, build integrity-based legal practice, and influence the justice system for good.",
        topics: ["Biblical Justice", "Legal Integrity", "Professional Ethics", "Kingdom Influence in Law"],
      },
      {
        icon: "🏥",
        level: "Intermediate",
        duration: "8 Weeks",
        title: "Medical Strategy — Faith & Medicine",
        desc: "For doctors and healthcare workers. Develop a vision for compassionate, Christ-centered healthcare, lead your medical team with servant leadership, and see your clinic as your mission.",
        topics: ["Compassionate Care", "Medical Ethics", "Team Leadership", "Healthcare Mission"],
      },
      {
        icon: "🔄",
        level: "Advanced",
        duration: "12 Weeks",
        title: "Leader Impact Next — Graduate Leaders",
        desc: "A specialized track for university graduates launching their careers. Builds the foundations for a life of influence — professionally, personally, and spiritually from day one.",
        topics: ["Career Purpose", "Graduate Leadership", "Life Mission", "Early-Career Impact"],
      },
    ],
    cta: {
      headline: "Ready to Lead with Greater Impact?",
      body: "Join a specialized group in your professional sector and become the influential leader God called you to be.",
      register: "Register Now",
      contact: "Ask a Question",
    },
  },

  // ── Contact Page ──────────────────────────────────────────────────────────
  contact: {
    hero: {
      badge: "Contact Us",
      headline: "We'd Love to Hear from You",
      sub: "Whether you want to join a group, partner with us, or simply learn more — reach out and we'll respond within 24 hours.",
    },
    info: [
      { icon: "✉️", title: "Email", value: "info@leaderstrategies.org" },
    ],
    form: {
      headline: "Send Us a Message",
      name: "Full Name",
      email: "Email Address",
      subject: "Subject",
      message: "Your Message",
      send: "Send Message",
      success: "Thank you! Your message has been sent. We'll get back to you soon.",
      namePlaceholder: "John Doe",
      emailPlaceholder: "john@example.com",
      subjectPlaceholder: "How can we help?",
      messagePlaceholder: "Write your message here...",
    },
  },
};

export default en;

type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
  ? DeepString<U>[]
  : { [K in keyof T]: DeepString<T[K]> };

type BaseDictionary = DeepString<typeof en>;

export interface ResourceItem {
  title: string;
  body: string;
  link?: string;
}

export interface ResourceFile {
  url: string;
  title: string;
}

export interface SubService {
  /** PDF downloads (resource pages). */
  files?: ResourceFile[];
  /** URL part: /services/<service>/<slug> */
  slug: string;
  title: string;
  intro?: string;
  /** Longer overview text. */
  body?: string;
  image?: string;
  gallery?: string[];
  videos?: string[];
  sections?: { title: string; desc: string; points: string[] }[];
  goal?: string;
}

export type ServiceItem = BaseDictionary["services"]["items"][number] & {
  /** Pages the tag chips link to. Empty/undefined = one page per tag. */
  subServices?: SubService[];
  /** Hero / cover photo. Falls back to the matching Media slot. */
  image?: string;
  logo?: string;
  slug?: string;
  /** Overview text on the service page. Falls back to the first section / intro. */
  overview?: string;
  /** Short text on the /services card. Falls back to `intro`. */
  brief?: string;
  /** Small label above the page title. */
  badge?: string;
  /** Heading above the overview text. */
  aboutHeading?: string;
  aboutImage?: string;
  /** Gallery photos, any number. */
  gallery?: string[];
  /** Videos: uploaded file URLs or YouTube / Vimeo links, any number. */
  videos?: string[];
};

export type NewsArticle = BaseDictionary["news"]["articles"][number] & {
  /** "" = automatic photo, "none" = no photo. */
  image?: string;
  /** Sector key: graduates | doctors | lawyers | teachers | business | media */
  sector?: string;
};

export type CourseItem = BaseDictionary["courses"]["items"][number] & {
  /** "" = automatic logo, "none" = no logo. */
  logo?: string;
};

export type HomeServiceItem = BaseDictionary["home"]["services"]["items"][number] & {
  logo?: string;
  slug?: string;
};

export type LeadershipSchoolContent = BaseDictionary["services"]["leadershipSchool"] & {
  videos?: string[];
  /** true once the school lives in `services.items` (it is then edited there). */
  migrated?: boolean;
};

export type Dictionary = Omit<BaseDictionary, "services" | "news" | "home" | "courses"> & {
  courses: Omit<BaseDictionary["courses"], "items"> & {
    items: CourseItem[];
  };
  home: Omit<BaseDictionary["home"], "services"> & {
    services: Omit<BaseDictionary["home"]["services"], "items"> & {
      items: HomeServiceItem[];
    };
  };
  services: Omit<BaseDictionary["services"], "items" | "leadershipSchool"> & {
    /** Slugs of default services already offered to this language (see seeds.ts). */
    seeded?: string[];
    items: ServiceItem[];
    leadershipSchool: LeadershipSchoolContent;
  };
  news: Omit<BaseDictionary["news"], "articles"> & {
    articles: NewsArticle[];
    /** Videos shown on the News page. */
    videos?: string[];
  };
};
