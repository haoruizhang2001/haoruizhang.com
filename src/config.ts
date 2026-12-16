export const siteConfig = {
  name: "Henry (Haorui) Zhang",
  title: "Data Scientist",
  description: "Portfolio website of Henry (Haorui) Zhang - Data Science, AI, and Quantitative Finance",
  // Main colour (the large blue areas) and the highlight colour (gold).
  accentColor: "#1d5bff",
  secondaryColor: "#ffc21a",
  social: {
    email: "haoruizhang@berkeley.edu",
    linkedin: "https://www.linkedin.com/in/haorui-zhang/",
    twitter: "",
    github: "https://github.com/haoruizhang2001",
  },
  aboutMe:
    "I am someone who works at the intersection of mathematics, computer science, data science, and quantitative finance. I am currently a Data Science Intern at Tencent (Level Infinite, its global gaming brand) in Palo Alto, where I apply statistical modeling, machine learning, and A/B testing to turn large, complex datasets into data-driven insights across game development, marketing, and operations. Alongside this, I am pursuing graduate studies at the University of Pennsylvania and UC Berkeley, and I am passionate about data modeling, machine learning, and AI-driven systems. I enjoy building practical, scalable solutions and exploring how intelligent models can solve real-world problems.",
  skills: {
    "Programming Languages": ["Python", "C/C++", "Java"],
    "ML/DL Frameworks": [
      "Scikit-Learn",
      "Pandas",
      "TensorFlow",
      "PyTorch",
      "XGBoost",
      "CUDA",
    ],
    "AI Skills": [
      "RAG",
      "LlamaIndex",
      "LangChain",
      "Ollama",
      "vLLM",
      "Prompt Engineering",
      "LLM Inference",
      "Vector Retrieval",
      "Agent Workflows",
    ],
    Tools: [
      "R",
      "MATLAB",
      "STATA",
      "VBA",
      "Excel",
      "Git",
      "Docker",
      "Power BI",
      "Tableau",
      "LaTeX",
    ],
    Databases: ["MySQL", "PostgreSQL", "MongoDB", "Neo4j"],
    "Big Data & Cloud": [
      "Apache Spark",
      "Databricks",
      "Snowflake",
      "AWS",
      "GCP",
      "Azure",
    ],
  },

  // Radar chart on the Status page. Hidden while this list has fewer than
  // three entries. Each entry is scored 0-100, for example
  // { label: "Machine Learning", short: "ML", value: 90 }. `short` is the
  // code printed on the chart itself; without it the full label is used.
  stats: [] as { label: string; short?: string; value: number }[],

  experience: [
    {
      company: "Tencent",
      title: "Data Science Intern",
      dateRange: "Jun 2026 - Present",
      location: "Palo Alto, CA",
      bullets: [],
    },
    {
      company: "Global Key Advisors",
      title: "Artificial Intelligence Research Intern",
      dateRange: "Oct 2025 - Jan 2026",
      location: "San Francisco, CA",
      bullets: [
        "Built an automated pipeline for noisy, multi-format financial records across 1,000+ startups, converting unstructured text into structured corporate intelligence",
        "Derived 20+ risk factors and event signals from financial disclosures through LLM-driven context analysis",
        "Backtested LLM-derived signals and achieved a 25% higher return than traditional machine learning baselines in explaining cross-sectional variation",
      ],
    },
    {
      company: "Haitong Securities",
      title: "Deal Sourcing and Client Coverage Intern (Quantitative Analysis Role)",
      dateRange: "Jul 2022 - Oct 2022",
      location: "Qingdao, China",
      bullets: [
        "Conducted fundamental analysis on financial statements of 200+ corporations with cumulative assets exceeding RMB 500 billion, successfully flagging a high-risk issuer before potential credit events",
        "Developed Python and MathPix automation to digitize financial tables in 15 seconds per table, saving around 40 team-hours weekly by removing manual entry",
        "Analyzed debt structures across 300+ companies and supported data-driven screening for investment banking debt issuance targeting",
      ],
    },
    {
      company: "Tsingtao Stone Asset Management",
      title: "Quantitative Researcher Intern",
      dateRange: "Dec 2021 - Mar 2022",
      location: "Qingdao, China",
      bullets: [
        "Conducted strategy development/back-test of energy futures trading, eliminated 30% of underperforming models",
        "Analyzed 12 financial factors, highlighted consistent significance of SMB and HML factors",
        "Performed quantitative analysis for 20 indices, identified root causes of model-market discrepancies",
      ],
    },
  ],
  // `incoming: true` marks a programme that has not started: the Career page
  // stamps it "Incoming" and the Status page skips it. Remove the flag once
  // the programme begins.
  education: [
    {
      school: "The George Washington University",
      degree: "D.Eng. in Artificial Intelligence & Machine Learning",
      dateRange: "Jan 2027 - Dec 2028 (Expected)",
      incoming: true,
      location: "Washington, DC",
      achievements: ["Research focus: the newest trends in AI"],
    },
    {
      school: "University of California, Berkeley",
      degree: "Master of Analytics",
      dateRange: "Aug 2025 - Aug 2026",
      location: "Berkeley, CA",
      achievements: [
        "CGPA: 3.968/4.0",
        "Coursework: Optimization, Data Analysis, Machine Learning, Database, Financial Engineering System",
      ],
    },
    {
      school: "University of Pennsylvania",
      degree: "Dual Degree: M.S.E. in Data Science & Computer and Information Technology",
      dateRange: "Aug 2023 - May 2026",
      location: "Philadelphia, PA",
      achievements: [
        "CGPA: 3.94/4.0",
        "Coursework: GPU Computing for ML Systems, Artificial Intelligence, Natural Language Processing, Deep Learning",
      ],
    },
    {
      school: "Washington University in St. Louis",
      degree: "M.S. in Quantitative Finance",
      dateRange: "Aug 2023 - Dec 2024",
      location: "St. Louis, MO",
      achievements: [
        "CGPA: 4.0/4.0 (Ranking: 1/89)",
        "Honors: Outstanding Finance Student, Charles F. Knight Scholarship, Beta Gamma Sigma Honor Society",
        "Coursework: Mathematical Finance, Real Analysis, Stochastic Analysis",
      ],
    },
    {
      school: "Sun Yat-sen University",
      degree: "B.Econ. in Finance",
      dateRange: "Sep 2019 - Jun 2023",
      location: "Guangzhou, China",
      achievements: ["CGPA: 3.9/4.0"],
    },
  ],

  // Game log at the top of the Side Quests page, grouped by year, newest
  // first. Only `name`, `year` and `status` are required. Example:
  // { name: "Game title", year: 2024, status: "Cleared", platform: "PC",
  //   hours: 80, rating: 9, note: "One line on what it was like." }
  // `until` is an optional later year for a game played across several
  // years; it is listed under that later year.
  games: [] as Game[],
};

export type GameStatus = "Playing" | "Cleared" | "Dropped";

export type Game = {
  name: string;
  year: number;
  until?: number;
  status: GameStatus;
  platform?: string;
  hours?: number;
  /** Out of 10. */
  rating?: number;
  note?: string;
};

/** True for an entry that has not started yet (see `education` above). */
export const isIncoming = (entry: { dateRange: string; incoming?: boolean }) =>
  entry.incoming === true || /incoming/i.test(entry.dateRange);
