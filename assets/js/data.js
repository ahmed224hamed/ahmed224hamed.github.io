/* =========================================================================
   SITE CONTENT — edit THIS file to update your portfolio.
   You don't need to touch any HTML. Everything below feeds the pages.

   HOW TO ADD A CERTIFICATE  -> add a new { ... } block to CERTIFICATES
   HOW TO ADD A PROJECT      -> add a new { ... } block to PROJECTS
   HOW TO CHANGE YOUR INTRO  -> edit the PROFILE block

   Keep the commas between blocks. Text inside "quotes" can be changed freely.
   ========================================================================= */

window.SITE_DATA = {

  /* -----------------------------------------------------------------------
     1) PROFILE  — powers the home page + header + footer + contact page
     ----------------------------------------------------------------------- */
  profile: {
    name:      "Ahmed Mohamed Hamed",
    initials:  "AH",                       // shown in the logo mark / avatar
    title:     "Financial & Operational Analyst",
    tagline:   "FMVA & FPAP Certified Finance Professional",
    location:  "Dubai, UAE",
    email:     "ahmed224hamed@gmail.com",  // used by the contact form & links
    phone:     "+971 55 664 8117",
    linkedin:  "https://linkedin.com/in/ahmed224hamed",

    // Short intro shown on the home page hero.
    summary:   "FMVA- and FPAP-certified finance professional with 10+ years in a " +
               "regulated banking environment, trusted to manage high-value government " +
               "and institutional accounts at one of the UAE's leading banks. I turn " +
               "complex financial data into decisions leadership can act on — building the " +
               "models, dashboards, and reporting that bring clarity to cash, budgets, and " +
               "performance across banking, corporate finance, and treasury.",

    // Small stats shown under the hero. Edit or remove any.
    stats: [
      { value: "10+",  label: "Years experience" },
      { value: "5",    label: "Certifications" },
      { value: "CBD",  label: "Commercial Bank of Dubai" }
    ],

    // Quick facts shown in the profile card on the home page.
    facts: [
      { k: "Open to",  v: "Finance · FP&A · Treasury · Bank Operations" },
      { k: "Focus",    v: "FP&A · Cash Management · Reporting" },
      { k: "Tools",    v: "Power BI · SQL · Advanced Excel (VBA)" },
      { k: "Education", v: "B.Com Accounting — Alexandria University" }
    ],

    // Core competency groups shown on the home page.
    competencies: [
      { title: "Financial Operations & Cash Management",
        items: ["Cash Position Monitoring", "Cash Flow Forecasting", "Liquidity Analysis", "Deposit Operations"] },
      { title: "Financial Planning & Analysis (FP&A)",
        items: ["3-Statement Modelling", "DCF Valuation", "Scenario & Sensitivity Analysis", "Budgeting & Forecasting"] },
      { title: "Reporting & Governance",
        items: ["Financial & Management Reporting", "Reconciliations", "AML/KYC", "CBUAE Compliance"] },
      { title: "Data & Automation",
        items: ["Power BI", "SQL", "Power Query / Power Pivot / VBA", "Dashboard Development"] }
    ]
  },

  /* -----------------------------------------------------------------------
     2) CERTIFICATES  — each block becomes a card + its own detail page.

     id        : short unique slug (letters/numbers/dashes). Used in the URL.
     name      : certificate title
     issuer    : who issued it (CFI, Coursera, ...)
     year      : year earned (or "" to hide)
     summary   : one line shown on the card
     about     : longer explanation shown on the detail page (what it covers)
     skills    : list of skills/tags
     verifyUrl : link to the OFFICIAL certificate / verification page.
                 (This is the "view a copy on the main website" button.)
     image     : OPTIONAL badge icon (small, shown beside the name). "" = none.
     certificate : OPTIONAL full certificate image shown on the detail page
                 before the official-certificate button. "" = show a note + button.
                 (You can upload these on your hosting platform later.)
     ----------------------------------------------------------------------- */
  certificates: [
    {
      id: "fmva",
      name: "Financial Modeling & Valuation Analyst (FMVA)",
      issuer: "Corporate Finance Institute (CFI)",
      year: "2026",
      credentialId: "171782428",
      summary: "Integrated 3-statement modelling, DCF valuation, budgeting and scenario analysis.",
      about: "The FMVA is CFI's flagship certification for financial analysts. It covers " +
             "building integrated 3-statement financial models, DCF and comparable-company " +
             "valuation, budgeting and forecasting, sensitivity and scenario analysis, and " +
             "presenting financial data for decision-making. Completing it required a capstone " +
             "model built from scratch with forecasting assumptions.",
      skills: ["3-Statement Modelling", "DCF Valuation", "Forecasting", "Scenario Analysis", "Excel"],
      verifyUrl: "http://credentials.corporatefinanceinstitute.com/1855e4b0-d863-4578-9811-b3b515c7d3f4#acc.mRjxBuh1",
      // No badge for now. To show the full certificate on the detail page later,
      // upload the scan on your host and set: certificate: "assets/img/fmva-certificate.jpg"
      image: "",
      certificate: ""
    },
    {
      id: "fpap",
      name: "Financial Planning & Analysis Professional (FPAP)",
      issuer: "Corporate Finance Institute (CFI)",
      year: "2026",
      credentialId: "181289455",
      summary: "Specialised FP&A program covering budgeting, forecasting and management reporting.",
      about: "The FPAP certification focuses on the FP&A function — budgeting and forecasting, " +
             "variance analysis, driver-based planning, management reporting, and business " +
             "partnering. It builds the skills needed to support leadership decisions with " +
             "forward-looking financial analysis. Accredited by the Higher Learning Commission, " +
             "NASBA (CPE Sponsor) and Walbrook Learning Centre.",
      skills: ["Budgeting & Forecasting", "Variance Analysis", "Management Reporting", "Business Partnering"],
      verifyUrl: "http://credentials.corporatefinanceinstitute.com/d04ceb0f-743c-4349-bf8c-bd022be58f91#acc.HEkDtxoG",
      // No badge for now. To show the full certificate on the detail page later,
      // upload the scan on your host and set: certificate: "assets/img/fpap-certificate.jpg"
      image: "",
      certificate: ""
    },
    {
      id: "ai-for-finance",
      name: "AI for Finance Specialization",
      issuer: "Corporate Finance Institute (CFI)",
      year: "",
      summary: "Applying AI and automation to financial forecasting and workflows.",
      about: "A specialization on applying artificial intelligence and automation within finance — " +
             "using AI-assisted forecasting, streamlining repetitive financial workflows, and " +
             "integrating modern tooling into analysis and reporting processes.",
      skills: ["AI for Finance", "Forecasting", "Workflow Automation"],
      verifyUrl: "http://credentials.corporatefinanceinstitute.com/cb87dd3c-0aba-4f6c-9e13-4ca1bf181def#acc.Xu48zCnG",
      // No badge for this one — leave image empty.
      image: ""
    },
    {
      id: "google-data-analytics",
      name: "Google Data Analytics Professional Certificate",
      issuer: "Coursera",
      year: "",
      summary: "End-to-end data analysis: cleaning, analysis, visualisation and SQL/R.",
      about: "Google's professional certificate covering the full data-analysis lifecycle — " +
             "asking the right questions, preparing and cleaning data, analysis, and " +
             "visualisation, with hands-on SQL, spreadsheets, and R. Adds a rigorous data " +
             "foundation to financial analysis work.",
      skills: ["Data Analysis", "SQL", "Data Cleaning", "Data Visualisation"],
      verifyUrl: "https://www.coursera.org/",
      // No badge for now.
      image: ""
    },
    {
      id: "power-bi",
      name: "Data Analysis with Power BI (Nanodegree)",
      issuer: "Udacity",
      year: "",
      summary: "Building interactive dashboards and data models in Power BI.",
      about: "A Udacity Nanodegree focused on Power BI — data modelling, DAX, building " +
             "interactive dashboards, and turning raw data into clear reporting for " +
             "stakeholders. Directly applied to cash-flow and KPI dashboards.",
      skills: ["Power BI", "DAX", "Data Modelling", "Dashboards"],
      verifyUrl: "https://www.udacity.com/",
      // No badge for this one — leave image empty.
      image: ""
    }
  ],

  /* -----------------------------------------------------------------------
     3) PROJECTS  — each block becomes a card + its own detail page with the
     Problem / Process / Solution / Result structure.

     These are TEMPLATE placeholders — replace the text with your real work.
     Duplicate a block to add more projects.

     id       : short unique slug (used in the URL)
     name     : project title
     category : short label (e.g. "FP&A", "Dashboard")
     year     : year (or "")
     summary  : one line shown on the card
     tools    : list of tools/tags
     images   : OPTIONAL list of photos shown ABOVE the write-up. Each is
                { src: "assets/img/projects/your-file.png", caption: "..." }.
                Save the image files in  assets/img/projects/  then list them here.
                Clicking an image opens it full-screen.
     pdf      : OPTIONAL path to a full report/model PDF, shown as a
                "View full model" button, e.g. "assets/docs/fpa-model.pdf".
     problem  : the challenge / context
     process  : how you approached it (can be an array for bullet points)
     solution : what you built / delivered
     result   : the outcome / impact
     ----------------------------------------------------------------------- */
  projects: [
    {
      id: "fpa-monthly-model",
      name: "FP&A Monthly Analysis & Reporting Model",
      category: "FP&A",
      year: "",
      summary: "An integrated monthly FP&A model turning raw actuals into budget-vs-actual variance analysis and a management reporting pack.",
      tools: ["Advanced Excel", "Power Query", "Power Pivot", "Power BI"],
      // Add screenshots of the model/dashboard here (save them in assets/img/projects/):
      images: [
        { src: "assets/img/projects/fpa-model-1.png", caption: "Executive summary & KPI overview" },
        { src: "assets/img/projects/fpa-model-2.png", caption: "Budget vs actual variance analysis" },
        { src: "assets/img/projects/fpa-model-3.png", caption: "Trend & forecast dashboard" }
      ],
      pdf: "assets/docs/fpa-model.pdf",
      problem:  "Monthly management reporting depended on manual spreadsheets — actuals, " +
                "budget and prior-period data lived in separate files, so building the " +
                "reporting pack was slow, error-prone, and left little time for actual analysis " +
                "or explaining what was driving the numbers.",
      process:  [
        "Consolidated actuals, budget and prior-year data into a single clean data model using Power Query.",
        "Built the calculation layer (KPIs, variances, margins, ratios) with Power Pivot / DAX measures.",
        "Designed budget-vs-actual and period-over-period variance views with driver breakdowns.",
        "Packaged the outputs into a repeatable, refreshable management reporting pack."
      ],
      solution: "A refreshable FP&A model that ingests the month's data and automatically " +
                "produces an executive summary, budget-vs-actual variance analysis, KPI trends, " +
                "and a forecast view — with commentary-ready visuals for leadership.",
      result:   "Cut manual report-building time dramatically, improved data accuracy and " +
                "consistency, and shifted the focus from compiling numbers to explaining the " +
                "variances and drivers behind them."
    },
    {
      id: "project-two",
      name: "Project Title Two",
      category: "Dashboard",
      year: "",
      summary: "Short one-line description of what this project delivered.",
      tools: ["Power BI", "DAX"],
      problem:  "Describe the business problem or question here.",
      process:  [
        "Step 1 — data sources and framing.",
        "Step 2 — build.",
        "Step 3 — validation."
      ],
      solution: "Describe what you delivered.",
      result:   "Describe the measurable outcome."
    },
    {
      id: "project-three",
      name: "Project Title Three",
      category: "Automation",
      year: "",
      summary: "Short one-line description of what this project delivered.",
      tools: ["Excel", "VBA", "Power Query"],
      problem:  "Describe the business problem or question here.",
      process:  [
        "Step 1 — data sources and framing.",
        "Step 2 — build.",
        "Step 3 — validation."
      ],
      solution: "Describe what you delivered.",
      result:   "Describe the measurable outcome."
    }
  ],

  /* -----------------------------------------------------------------------
     4) SERVICES  — shown on the Contact page as things people can request.
     ----------------------------------------------------------------------- */
  services: [
    { icon: "📊", title: "Financial Modelling & Valuation",
      desc: "3-statement models, DCF valuation, scenario and sensitivity analysis." },
    { icon: "📈", title: "FP&A — Budgeting & Forecasting",
      desc: "Budgets, rolling forecasts, variance analysis and management reporting." },
    { icon: "🧮", title: "Dashboards & Reporting Automation",
      desc: "Power BI dashboards and automated Excel/SQL reporting for KPIs and cash flow." },
    { icon: "🤝", title: "Consulting / Hiring / Contract",
      desc: "Full-time roles, freelance engagements, or advisory on finance operations." }
  ]
};
