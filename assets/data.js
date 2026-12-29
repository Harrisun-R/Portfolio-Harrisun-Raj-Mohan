/* All portfolio content lives here. Edit this file to update the site. */
window.PORTFOLIO = {
  linkedin: "https://www.linkedin.com/in/harrisun-raj-mohan",

  categories: [
    { id: "all", label: "All" },
    { id: "agentic", label: "AI & agentic" },
    { id: "automation", label: "Automation & compliance" },
    { id: "product", label: "Product builds & concepts" }
  ],

  projects: [
    {
      slug: "policy-guardrail", cat: "agentic", wide: true,
      title: "Real-Time Policy Guardrail",
      blurb: "A multi-agent verification system that checks policy data inside the bind cycle and intercepts document dispatches before errors reach a customer.",
      from: "20% policy errors", to: "0%",
      overview: "An automated verification system built on AutoGen and the Gemini API. It verifies policy data within 1.5-minute bind cycles and intercepts document dispatches in real time, eliminating policy errors and mitigating compliance risk.",
      impact: ["Policy errors cut from 20% to 0%", "Verification runs inside a 1.5-minute bind cycle", "Compliance risk caught before documents are dispatched"],
      pattern: ["Execution agent performs the verification", "Critic agent challenges the result", "Deterministic circuit breakers stop a bad dispatch"],
      stack: ["AutoGen", "Gemini API", "Python"],
      role: "Led product strategy", context: "WeSure Insuretech"
    },
    {
      slug: "rule-engine-rag", cat: "agentic", wide: true,
      title: "Rule Engine RAG & Impact Analyzer",
      blurb: "A live documentation platform and simulator that answers what a rating-rule change will touch, before anyone makes it.",
      from: "5 hrs per analysis", to: "5–10 min",
      overview: "A RAG platform and simulator built with AutoGen and the Qdrant vector database. It acts as live documentation for the rating rule engine and simulates rule dependencies so impact analysis no longer depends on manual tracing.",
      impact: ["Impact analysis time cut from 5 hours to 5–10 minutes", "100% precision on retrieval", "Rating rule dependencies simulated before a change ships"],
      pattern: ["Code-graph ingestion keeps the knowledge base in sync with the codebase and specs", "Hybrid retrieval (dense + BM25) with context-preserving chunking", "Retrieval confidence gating", "\"What-if\" dependency simulation"],
      stack: ["AutoGen", "Qdrant", "RAG", "Python"],
      role: "Architected the platform", context: "WeSure Insuretech"
    },
    {
      slug: "self-healing-qa", cat: "agentic",
      title: "Self-Healing QA Suite",
      blurb: "An LLM-guided browser test engine that repairs its own broken locators and runs the regression suite overnight.",
      from: "25 man-days", to: "1 overnight run",
      overview: "An LLM QA automation engine built on Playwright and Gemini. It replaced 25 man-days of QA effort across 5 engineers with a single automated overnight run.",
      impact: ["25 man-days of QA labour replaced by one automated overnight run", "Effort previously spread across 5 engineers"],
      pattern: ["Failure interception", "Intent-based DOM inspection", "LLM locator repair", "Audit reporting"],
      stack: ["Playwright", "Gemini", "Python"],
      role: "Directed discovery and built the engine", context: "WeSure Insuretech"
    },
    {
      slug: "class-code-mapper", cat: "agentic",
      title: "Semantic Class Code Mapper",
      blurb: "An NLP taxonomy mapper that aligns Workers' Comp carrier class codes semantically instead of by hand.",
      from: "2 days per state", to: "15 min",
      overview: "A carrier code mapping tool for Workers' Compensation, productized using sentence transformers. It aligns taxonomies semantically, removing the slowest manual step in onboarding a new state.",
      impact: ["State mapping time cut from 2 days to 15 minutes", "98.4% speedup in taxonomy alignment"],
      stack: ["Sentence-Transformers", "NLP", "Python"],
      role: "Built and productized", context: "WeSure Insuretech"
    },
    {
      slug: "release-reporter", cat: "agentic",
      title: "Multimodal Release Reporter",
      blurb: "Turns technical release logs into updates a C-suite reader can use.",
      from: "2 man-days", to: "2 min",
      overview: "An AI tool built on Gemini that converts technical logs into C-suite updates, removing the manual effort of preparing release reports.",
      impact: ["Report preparation cut from 2 man-days to 2 minutes"],
      pattern: ["Ingests PRs, screenshots and telemetry", "Generates role-based changelogs", "Produces executive summaries"],
      stack: ["Gemini (multimodal)", "Python"],
      role: "Productized", context: "WeSure Insuretech"
    },
    {
      slug: "underwriting-valuations", cat: "agentic",
      title: "Underwriting Valuations",
      blurb: "An LLM tool that prepares the monthly property valuation report for underwriting.",
      from: "1 man-day monthly", to: "2 min",
      overview: "An LLM tool deployed on Gemma 4 31B for property valuations, automating monthly report preparation for the underwriting team.",
      impact: ["Monthly report preparation cut from 1 man-day to 2 minutes"],
      stack: ["Gemma 4 31B", "Python"],
      role: "Deployed", context: "WeSure Insuretech"
    },
    {
      slug: "aspose-linq-configurer", cat: "agentic",
      title: "Aspose LINQ Configurer",
      blurb: "An AI pipeline that maps Word specifications to Aspose LINQ document templates.",
      from: "1–2 days setup", to: "Minutes",
      overview: "An AI pipeline built on Gemini that maps Word specs to Aspose LINQ templates, taking document template setup from days to minutes.",
      impact: ["Template setup cut from 1–2 days to minutes"],
      pattern: ["Deterministic layout parsing", "Targeted LLM mapping", "Programmatic validation"],
      stack: ["Gemini", "Aspose LINQ", "Python"],
      role: "Built", context: "WeSure Insuretech"
    },
    {
      slug: "renewal-contract-verifier", cat: "automation",
      title: "Renewal Contract Verifier",
      blurb: "An automated contract auditor that verifies policy terms on every renewal.",
      from: "20% renewal errors", to: "0%",
      overview: "An automated contract comparison engine built with Pandas that verifies policy terms at renewal.",
      impact: ["Renewal errors dropped from 20% to 0%"],
      stack: ["Python", "Pandas"],
      role: "Productized", context: "WeSure Insuretech"
    },
    {
      slug: "irpm-audit-generator", cat: "automation",
      title: "IRPM Audit Generator",
      blurb: "Log analytics that assemble compliance audit files for a 100-policy sample in minutes.",
      from: "25 hrs", to: "5 min",
      overview: "Log analytics tools built with Pandas that generate IRPM compliance audit files.",
      impact: ["100-policy compliance audit file creation compressed from 25 hours to 5 minutes"],
      stack: ["Python", "Pandas"],
      role: "Built", context: "WeSure Insuretech"
    },
    {
      slug: "questionnaire-setup-creator", cat: "automation",
      title: "Questionnaire Setup Creator",
      blurb: "A SQL tool that generates the database configuration for underwriting questions.",
      from: "2 days", to: "2 min",
      overview: "A SQL tool for underwriting questionnaires that removes hand-written database configuration from the setup cycle.",
      impact: ["Database configuration cycles cut from 2 days to 2 minutes"],
      stack: ["SQL"],
      role: "Engineered", context: "WeSure Insuretech"
    },
    {
      slug: "audit-log-documentation", cat: "automation",
      title: "Audit Log Documentation",
      blurb: "Log parsing scripts that draft audit documentation straight from system logs.",
      from: "5 man-days", to: "1 man-day",
      overview: "Log parsing scripts built with python-docx that generate audit files from logs.",
      impact: ["Preparation effort cut from 5 man-days to 1 man-day"],
      stack: ["Python", "python-docx"],
      role: "Built", context: "WeSure Insuretech"
    },
    {
      slug: "ai-ml-decision-support", cat: "product",
      title: "AI/ML Decision Support Tool",
      blurb: "Helps product managers pick suitable AI and ML models for their industry and product objective.",
      when: "Aug 2025",
      overview: "An interactive app that helps product managers identify suitable AI and ML models for their specific industry and product objectives. Instead of relying on manual research or static documentation, it uses large language models via OpenRouter to provide structured, actionable recommendations instantly.",
      impact: ["Pick predefined industries and objectives, or enter custom inputs", "Download recommendations as CSV for reporting and collaboration"],
      stack: ["LLMs via OpenRouter", "Generative AI"],
      role: "Side build", context: "Personal project"
    },
    {
      slug: "sentiment-analyzer", cat: "product",
      title: "Product Customer Sentiment Analyzer",
      blurb: "Goes past a basic sentiment score to surface what customers are actually saying.",
      when: "Nov – Dec 2024",
      overview: "An app that helps product teams gain deeper insight into customer feedback. Beyond manual review or basic sentiment scores, it surfaces actionable insights.",
      impact: ["Detailed sentiment analysis", "Keyword extraction", "Visualization of sentiment trends"],
      stack: ["Qualitative & quantitative research", "Product management"],
      role: "Side build", context: "Personal project"
    },
    {
      slug: "roadmap-tool", cat: "product",
      title: "Roadmap Planning & Visualization Tool",
      blurb: "An interactive replacement for scattered data and static roadmap slides.",
      when: "Nov 2024",
      overview: "An app concept to help product managers and planners organize and visualize roadmaps. It replaces scattered data and static tools with an interactive platform.",
      impact: ["Track milestones, phases and dependencies in one place"],
      stack: ["Product roadmapping", "Data visualization"],
      role: "Concept", context: "Personal project"
    },
    {
      slug: "feature-prioritization", cat: "product",
      title: "Feature Prioritization Tool",
      blurb: "Rank features with RICE, MoSCoW or Kano instead of the loudest voice in the room.",
      when: "Oct 2024",
      overview: "An app that helps product managers prioritize features with a structured, data-driven method.",
      impact: ["Multiple prioritization models: RICE, MoSCoW, Kano", "Ranks features on impact, value and customer satisfaction"],
      stack: ["Python", "Feature prioritization"],
      role: "Side build", context: "Personal project"
    },
    {
      slug: "webgenie", cat: "product",
      title: "WebGenie, a Web Concierge Service",
      blurb: "One-stop online presence management for small businesses, driven by a voice note.",
      when: "Dec 2020 – Apr 2021",
      overview: "A one-stop online presence management service for micro, small and medium businesses and professionals. From a voice note, it updates websites, makes marketing videos and social posts, and adds products to e-commerce sites, so customers can focus on their business.",
      impact: ["60% increase in desirability through optimized pricing and branding", "Usability metrics improved by 75% through intuitive UX design", "Market research identified a 20% market gap for targeted customer segments"],
      stack: ["Product strategy", "Wireframing", "Market research", "Stakeholder management"],
      role: "Product Management Consultant", context: "IIM Lucknow program"
    },
    {
      slug: "bikers-weather", cat: "product",
      title: "Biker's Weather App",
      blurb: "Weather along the whole route, not just at the start and the destination.",
      when: "Jun – Jul 2021",
      overview: "An app concept for long-distance bikers affected by weather along their route. Bikers usually check weather only at the start and destination, leaving them blind to conditions along the way.",
      stack: ["Design thinking", "Wireframing"],
      role: "Concept", context: "Personal project"
    },
    {
      slug: "proment", cat: "product",
      title: "ProMent",
      blurb: "Connects professionals breaking into product management with mentors.",
      when: "Apr – Jun 2021",
      overview: "An app concept that helps professionals looking to break into Product Management find mentors to guide them.",
      stack: ["Design thinking", "Wireframing"],
      role: "Concept", context: "Personal project"
    }
  ],

  timeline: [
    { when: "Jun 2026 – Present", role: "Senior AI Solution Consultant", org: "WeSure Insuretech · Bengaluru", now: true, line: "Leading AI and agentic product innovation: guardrails, RAG platforms, self-healing QA and compliance automation for internal operations teams." },
    { when: "Jun 2024 – May 2026", role: "Consultant, Product Consulting", org: "WeSure Insuretech", line: "Owned the end-to-end lifecycle of feature rollouts for 100+ users and automated redundant processes, cutting manual intervention by 25%." },
    { when: "May 2022 – May 2024", role: "Business Analyst, Product Consulting", org: "WeSure Insuretech", line: "Built test case generators that cut test lead time by 70% and go-to-market time by 2 weeks per release." },
    { when: "Nov 2020 – Apr 2022", role: "Product Consultant (Freelance)", org: "WebGenie · Coir industry client", line: "Product strategy, roadmaps and a project monitoring app that reduced reporting errors by 40%." },
    { when: "Jul 2017 – Dec 2020", role: "Trainee Engineer to Engineer II", org: "Safran Engineering Services · Bengaluru", line: "Principal customer focal for Safran Helicopter Engines across four engine projects in India and France." }
  ],

  experience: [
    {
      org: "WeSure Insuretech Services (India)", sub: "Full-time · Bengaluru · Hybrid",
      roles: [
        { title: "Senior AI Solution Consultant", when: "Jun 2026 – Present",
          groups: [
            { name: "AI & agentic product innovation", items: [
              "Real-Time Policy Guardrail: led strategy for a multi-agent system (AutoGen, Gemini) verifying policy data in 1.5-min bind cycles, cutting errors from 20% to 0%.",
              "Semantic Class Code Mapper: built an NLP taxonomy mapper (Sentence-Transformers) for Workers' Comp, cutting state mapping from 2 days to 15 mins.",
              "Rule Engine RAG & Analyzer: architected a RAG platform and simulator (AutoGen, Qdrant) with 100% precision, cutting impact analysis from 5 hrs to 5–10 mins.",
              "Self-Healing QA Suite: built an LLM QA automation engine (Playwright, Gemini), replacing 25 man-days of QA labour with 1 automated overnight run.",
              "Multimodal Release Reporter: productized an AI tool (Gemini) converting tech logs to C-suite updates, cutting report prep from 2 man-days to 2 mins.",
              "Underwriting Valuations: deployed an LLM tool (Gemma 4 31B) for property valuations, cutting monthly report prep from 1 man-day to 2 mins.",
              "Aspose LINQ Configurer: built an AI pipeline (Gemini) mapping Word specs to Aspose LINQ templates, cutting setup from 1–2 days to minutes."
            ]},
            { name: "Process automation & compliance", items: [
              "Renewal Contract Verifier: productized an automated contract auditor (Pandas) verifying policy terms, dropping renewal errors from 20% to 0%.",
              "IRPM Audit Generator: built log analytics tools (Pandas) compressing 100-policy compliance audit file creation from 25 hrs to 5 mins.",
              "Questionnaire Setup Creator: engineered a SQL tool for underwriting questions, cutting DB config cycles from 2 days to 2 mins.",
              "Audit Log Documentation: built log parsing scripts (python-docx) for audit files, cutting prep effort from 5 man-days to 1 man-day."
            ]}
          ]},
        { title: "Consultant, Product Consulting", when: "Jun 2024 – May 2026",
          items: [
            "Spearheaded the end-to-end product lifecycle of feature rollouts, impacting 100+ users.",
            "Designed user stories and acceptance criteria, reducing development errors by 15%.",
            "Automated redundant processes, achieving a 25% reduction in manual intervention and improving team efficiency.",
            "Enhanced product configurations by training 10+ cross-functional team members, improving feature adoption rates by 20%.",
            "Created technical documentation, boosting onboarding speed for new functional team members by 30%."
          ]},
        { title: "Business Analyst, Product Consulting", when: "May 2022 – May 2024",
          items: [
            "Translated business needs into actionable technical requirements, enabling seamless delivery of 5+ major features annually.",
            "Led the integration of technologies, improving core system performance by 30% and reducing the time customers take to get a quote and bind a policy.",
            "Developed test case generators, cutting test lead time by 70% and reducing go-to-market time by 2 weeks per release.",
            "Managed content updates for U.S. websites, increasing web traffic by 15% YoY."
          ]}
      ]
    },
    {
      org: "Freelance product consulting", sub: "India · Remote",
      roles: [
        { title: "Product Consultant / Product Developer", when: "Jul 2021 – Apr 2022",
          items: [
            "Developed a project monitoring application for coir industries, reducing reporting errors by 40%.",
            "Conducted customer interviews to refine product features, increasing adoption by 50%."
          ]},
        { title: "Product Management Consultant, WebGenie", when: "Nov 2020 – Apr 2021",
          items: [
            "Designed product strategy and roadmap, driving a 60% increase in desirability through optimized pricing and branding.",
            "Enhanced user flows, improving usability metrics by 75% through intuitive UX design.",
            "Conducted market research identifying a 20% market gap for targeted customer segments."
          ]}
      ]
    },
    {
      org: "Safran Engineering Services", sub: "Full-time · Bengaluru",
      roles: [
        { title: "Engineer II", when: "Jul 2019 – Dec 2020",
          items: [
            "Acted as the principal customer focal for Safran Helicopter Engines in India and France, maintaining 110%+ work efficiency across four helicopter engine projects.",
            "Streamlined technical manual delivery by implementing automation, reducing delivery time by 15%.",
            "Eliminated 30% of process defects by integrating mistake-proofing in documentation workflows, saving costs in lakhs annually.",
            "Developed a resource allocation and project tracking tool, reducing work allocation time by 80%."
          ]},
        { title: "Engineer I", when: "Jan 2018 – Jul 2019",
          items: ["Worked on technical manuals and technical illustrations for Safran Helicopter Engines."]},
        { title: "Trainee Engineer", when: "Jul 2017 – Jan 2018", items: [] }
      ]
    },
    {
      org: "Early training", sub: "Internships",
      roles: [
        { title: "Inplant Trainee, Taneja Aerospace and Aviation", when: "Jun 2016",
          items: ["Trained across Aerodrome, Maintenance, Process Shop, Assembly Shop, Sheet Metal Shop and Avionics Labs; learned heat treatment, NDT processes and ATC procedures."]},
        { title: "Internship Trainee, Force Motors", when: "Jun – Jul 2015",
          items: ["Tool Room Department: hands-on experience designing and maintaining tools, dies, jigs and fixtures."]}
      ]
    }
  ],

  focus: ["AI Product Strategy", "Agentic AI Systems", "LLM Integration", "Product Discovery", "Internal Workflow Automation"],
  pm: ["Roadmapping", "RICE / Kano", "User Research", "Agile / Scrum", "Streamlit Tooling", "Jira", "Figma"],
  tech: ["Python", "Gemini / Claude APIs", "AutoGen", "RAG Systems", "SQL", "Vector Databases", "MCP"],

  education: [
    { when: "Jan 2025 – Dec 2026", name: "MBA, Data Science & Business Analytics", org: "Dr. D. Y. Patil Vidyapeeth (DPU)", grade: "98.25%" },
    { when: "2020 – 2021", name: "Executive Program, Data-Driven Product Management", org: "Indian Institute of Management, Lucknow", grade: "80.4%" },
    { when: "2013 – 2017", name: "Bachelor's, Aerospace Engineering", org: "SASTRA · SAE BAJA 2015 team member", grade: "7.16 CGPA" }
  ],

  certs: [
    ["AI Fluency for Builders", "Anthropic", "Jul 2026"],
    ["Introduction to Subagents", "Anthropic", "May 2026"],
    ["AI Fluency for Small Businesses", "Anthropic", "May 2026"],
    ["Claude 101", "Anthropic", "Apr 2026"],
    ["AI Fluency Framework & Foundations", "Anthropic", "Mar 2026"],
    ["Model Context Protocol: Advanced Topics", "Anthropic", "Mar 2026"],
    ["Introduction to Model Context Protocol", "Anthropic", "Mar 2026"],
    ["Generative AI Primer", "Vanderbilt University", "Aug 2025"],
    ["Agentic AI and AI Agents: A Primer for Leaders", "Vanderbilt University", "Jul 2025"],
    ["Product Experimentation Micro-Certification (PEC)", "Product School", "Mar 2025"],
    ["Introduction to Software Product Management", "University of Alberta", "Feb 2025"],
    ["Digital Adoption Certification", "Pendo.io", "Sep 2024"],
    ["Product Discovery Micro-Certification (PDC)", "Product School", "Sep 2024"],
    ["Radical Product Thinking: Vision Setting", "Pendo.io", "Sep 2024"],
    ["AI for Product Management", "Pendo.io", "Aug 2024"],
    ["Artificial Intelligence Micro-Certification (AIC)", "Product School", "Apr 2024"],
    ["Product Launches Micro-Certification (PRLC)", "Product School", "Jan 2024"],
    ["JPMorgan Chase & Co. Agile Job Simulation", "Forage", "Dec 2023"],
    ["Product Roadmapping Micro-Certification (PRC)", "Product School", "Oct 2023"],
    ["Product Strategy Micro-Certification (PSC)", "Product School", "Sep 2023"],
    ["Generative AI Fundamentals", "Google Cloud Skills Boost", "Jul 2023"],
    ["Introduction to Generative AI", "Google Cloud Skills Boost", "Jun 2023"],
    ["Introduction to AI", "University of Helsinki", "Apr 2023"],
    ["Python for Data Science", "Sololearn", "Jan 2022"],
    ["R", "Sololearn", "Jan 2022"],
    ["SQL", "Sololearn", "Jan 2022"],
    ["IIM Lucknow – Wiley Executive Program in Data Driven Product Management", "WileyNXT", "Jun 2021"],
    ["Wiley Certified Design Thinking Practitioner", "WileyNXT", "May 2021"],
    ["Wiley Certified Python Programmer", "WileyNXT", "Apr 2021"],
    ["Lean Six Sigma Green Belt (ICGB)", "Man2Succeed Group", "Jun 2016"]
  ],

  writing: [
    { route: "series", title: "Enterprise AI & System Architecture", text: "A 12-part LinkedIn series on building AI that survives production: guardrails, high-reliability RAG, exception pathways and self-healing automation.", more: "Browse the series" },
    { route: "series", title: "The Frontier Model Fallacy", text: "Access to a frontier model doesn't make you a better AI engineer. Frontier models push the ceiling; architecture sets the floor.", more: "Read the idea" },
    { route: "publication", title: "Ultracapable UAV for Military Purpose", text: "Paper presented at the World Congress on Engineering 2016 (IAENG) on a multi-sensor UAV with autonomous return-to-base.", more: "View abstract" }
  ],

  series: [
    ["Essay", "The Frontier Model Fallacy", "Access to a frontier model doesn't make you a better AI engineer; production exposes architecture through determinism, token economics and production evals."],
    ["12 / 12", "Principles", "Decision-first scoping, layered verification, deterministic bounding, resilient failure handling."],
    ["11 / 12", "Compliance and audit reporting", "The highest-ROI AI is often here: deterministic log extraction, rule-based mapping, targeted LLM triaging."],
    ["10 / 12", "Multimodal release pipelines", "Translating PRs, screenshots and telemetry into role-based changelogs and executive summaries."],
    ["09 / 12", "Self-healing browser test automation", "Failure interception, intent-based DOM inspection, LLM locator repair, audit reporting."],
    ["08 / 12", "Designing exception pathways", "Confidence drops, context contradictions, schema breaches, audit tracing."],
    ["07 / 12", "Dual-layer agentic guardrails", "Execution agent, critic agent, deterministic circuit breakers."],
    ["06 / 12", "Hybrid document automation", "Deterministic layout parsing, targeted LLM mapping, programmatic validation."],
    ["05 / 12", "RAG as a living semantic twin of codebases", "AST/code-graph ingestion, spec sync, \"what-if\" dependency simulation."],
    ["04 / 12", "High-reliability RAG", "Context-preserving chunking, hybrid retrieval (dense + BM25), retrieval confidence gating."]
  ],

  publication: {
    title: "Ultracapable UAV for Military Purpose",
    venue: "World Congress on Engineering 2016 (IAENG 2016) · Jun 1, 2016",
    text: "Describes the design and functionality of a specialized UAV for military applications, built with state-of-the-art avionics and communications and able to sense and withstand adverse weather. With six-dimensional multi-sensor capability (EO/IR/LRF/Laser Designator, SAR/MPR, ELINT, COMINT, COM Relay, and a wide-eye scanner), the UAV can detect enemy infiltration, mark enemy coordinates for soldiers, operate in autonomous and manual modes, and return to base autonomously if the ground-station signal is lost."
  },

  quotes: [
    { name: "Baishali Shome", title: "Landing Gear Systems Engineer at Airbus · managed Harrisun at Safran", text: "He always finds ways to automate the tedious work and enabling himself and the team to work smarter and faster." },
    { name: "Lakshmi Priya Raghuraman", title: "Senior Technical Consultant at WeSure Insuretech", text: "No matter the complexity of a question, he never responds with \"I don't know\". Instead, he provides thoughtful, well-reasoned answers." },
    { name: "Srihari Venkatesan", title: "Lead AI Engineer", text: "Harrisun has a remarkable talent for utilizing technology in strategic ways. His approach is always data-driven." }
  ],

  recs: [
    { name: "Lakshmi Priya Raghuraman", title: "Senior Technical Consultant at WeSure Insuretech", meta: "March 2025 · Worked with Harrisun on the same team", paras: [
      "I am honored to recommend Harrisun a truly exceptional professional who embodies hard work, intelligence, and an unquenchable thirst for knowledge. His ability to seamlessly blend smart work with deep expertise makes him an invaluable asset to any team.",
      "What sets Harrisun apart is his relentless curiosity and problem-solving mindset. He never stops exploring the unknown, always striving to gain knowledge and foresee potential challenges before they arise. No matter the complexity of a question, he never responds with \"I don't know\"—instead, he provides thoughtful, well-reasoned answers that demonstrate his deep understanding and innovative thinking. His ability to think outside the box ensures that solutions are not just effective but also unique and forward-looking.",
      "Beyond his technical and intellectual strengths, his friendly and supportive nature makes him a great team player. He is always willing to help others, providing guidance and encouragement whenever needed. His sense of humor adds a refreshing touch to the workplace, making stressful situations much more manageable. In every challenge, he is a pillar of belief, ensuring that there is always a solution to be found.",
      "I highly recommend Harrisun for any role that values knowledge, problem-solving, and a collaborative spirit. He is an inspiring professional who brings both intellect and positivity to any environment."
    ]},
    { name: "Tejashree Dhage", title: "Functional BA at WeSure Insuretech · ex-BNY Mellon", meta: "August 2024 · Worked with Harrisun on the same team", paras: [
      "I found him to be hard-working, bright, and a skilled Product Consultant. His analytical skills are outstanding. I particularly enjoyed his sense of humor to deal with stressful situations. But what makes him stand out is his willingness to help others even though he is loaded with his work. I am glad that I am working with him at weSure Insuretech and no doubt he is THE BEST asset for the company."
    ]},
    { name: "Srihari Venkatesan", title: "Lead AI Engineer · Building Production Agentic Systems", meta: "January 2024 · Studied together", paras: [
      "I'm writing to highly recommend Harrisun for any role that intersects technology and management. Having known Harrisun for several years, I've been consistently impressed by his exceptional blend of analytical and strategic thinking skills.",
      "Harrisun has a remarkable talent for utilizing technology in strategic ways, a skill that has repeatedly proven invaluable in our projects. His analytical abilities allow him to break down complex concepts into manageable tasks, driving efficiency and innovation. His approach is always data-driven, ensuring decisions are grounded in solid evidence and analysis.",
      "Moreover, his critical thinking skills enable him to foresee potential challenges and devise effective solutions. In a landscape where technology evolves rapidly, Harrisun's ability to adapt and think strategically is a true asset. His presence in any technology-driven team would undoubtedly lead to impactful and progressive outcomes."
    ]},
    { name: "Arvind T", title: "Lead Design Engineer at Cyient Ltd.", meta: "October 2021 · Worked with Harrisun on the same team", paras: [
      "I am glad to have worked with Harrisun at Safran. Smart, knowledge, innovation and automation are the terms I like to associate with Harrisun. He worked as the principal focal for 4 engine programs of Safran HE and client appreciation was always a part of it for his on quality deliverables, OTDs and prompt response. He excels in his responsibilities, doesn't hesitate to share his opinion and adds value to the projects. He made the tedious work easier for people around him with his quick automations due to him being inquisitive and having proficiency over various programming languages."
    ]},
    { name: "Sharankumar Bannimatti", title: "Technical Writer at Ingersoll Rand", meta: "October 2021 · Worked with Harrisun on the same team", paras: [
      "Harrisun is knowledgeable, articulate, and a pleasure to work with. He is somebody I trust and look forward to for guidance and advice. There has never been a time he has left me without a solution for a problem I have. He brings integrity and intelligence to his work and I believe his overall presence had a positive impact on the team and my individual experience working there as well. He is an asset to any company that he's with."
    ]},
    { name: "Baishali Shome", title: "Landing Gear Systems Engineer at Airbus", meta: "October 2021 · Managed Harrisun directly", paras: [
      "I had the opportunity to work with Harrisun during his time at Safran Engineering Services. Harrisun is a proactive, result-oriented, responsible, and technically sound employee and he is always ready to put all his energy and time to get the job done. He is a great team player and makes the team smarter by sharing his vast knowledge. He always finds ways to automate the tedious work and enabling himself and the team to work smarter and faster. He always demonstrated a willingness to learn new things. He was the principal customer focal for few engine programs. He maintained good customer relations during that period. He is attuned to producing the best quality work and on-time deliveries for any given project or assignment. He works with great efficiency. I would not hesitate to recommend him for any position."
    ]}
  ],

  awards: [
    { when: "Apr 2025", name: "Extra Mile", text: "WeSure Insuretech · for initiating process improvement in Release Management." },
    { when: "Jan 2018", name: "Best Squadron (Gold)", text: "Safran Engineering Services · best-performing team of the year." }
  ]
};
