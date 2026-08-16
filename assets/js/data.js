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
    // Professional photo shown on the profile card. Save your headshot as
    //   assets/img/profile.jpg
    // and it appears automatically. Leave "" to show the "AH" monogram instead.
    // (A square/head-and-shoulders crop looks best.)
    photo:     "assets/img/profile.jpg",
    title:     "Financial Analyst · FP&A & Modeling",
    tagline:   "FMVA & FPAP Certified · Financial Modeling · FP&A · Power BI",
    location:  "Dubai, UAE",
    email:     "ahmed224hamed@gmail.com",  // used by the contact form & links
    phone:     "+971 55 664 8117",
    linkedin:  "https://linkedin.com/in/ahmed224hamed",

    // Contact form endpoint (Formspree). Submissions arrive at your email above
    // AND in your Formspree dashboard. To change it, paste a new Formspree URL.
    formEndpoint: "https://formspree.io/f/xpqvvadg",

    // Short intro shown on the home page hero.
    summary:   "I build financial models, forecasts, and dashboards that turn complex " +
               "data into decisions leadership can act on.",
    // A second, supporting line shown under the summary (kept short for a calm hero).
    summarySub: "FMVA- & FPAP-certified Financial Analyst with 10+ years at one of the UAE's leading banks.",

    // Small stats shown under the hero. Edit or remove any.
    stats: [
      { value: "10+",  label: "Years experience" },
      { value: "4",    label: "Certifications" },
      { value: "CBD",  label: "Commercial Bank of Dubai" }
    ],

    // Quick facts shown in the profile card on the home page.
    facts: [
      { k: "Open to",  v: "Financial Analyst · FP&A · Financial Modeling · Reporting" },
      { k: "Focus",    v: "Modeling · Forecasting · Reporting & Dashboards" },
      { k: "Tools",    v: "Power BI · SQL · Advanced Excel (VBA)" },
      { k: "Education", v: "B.Com Accounting — Alexandria University" }
    ],

    // Core competency groups shown on the home page.
    competencies: [
      { title: "Banking Operations & Compliance",
        items: ["Government Fee Collection & Settlement", "Reconciliation & Exception Management",
                "High-Volume Transaction Processing", "AML/KYC · CBUAE Compliance"] },
      { title: "Financial Planning & Analysis (FP&A)",
        items: ["3-Statement Modelling", "DCF Valuation", "Scenario & Sensitivity Analysis", "Budgeting & Forecasting"] },
      { title: "Accounting & Reporting",
        items: ["Financial & Management Reporting", "Income Statement · Balance Sheet · Cash Flow",
                "Account Reconciliations", "Internal Controls"] },
      { title: "Data & Automation",
        items: ["Power BI", "SQL", "Power Query / Power Pivot / VBA", "Dashboard Development"] }
    ],

    // Work experience shown on the home page (most recent first).
    experience: [
      {
        company: "Commercial Bank of Dubai (CBD)",
        location: "Dubai, UAE",
        span: "Jan 2016 – Present",
        // `title` is the official job title on record. The `roles` below are
        // scope phases within it, not separate titles. This must stay identical
        // to the CV — recruiters read one, then click through to the other.
        title: "Bank Teller — Government Services Collection Operations",
        roles: [
          { title: "Dubai Civil Defence (DCD) — Fee Collection Operations", span: "2023 – Present",
            desc: "Front-line financial operations for CBD's DCD mandate — ~150 transactions a day, " +
                  "fee assessment against tariff rules (including built-up-area drawing approvals), " +
                  "daily reconciliation and settlement, and the annual transaction analysis supplied " +
                  "to each of DCD's eight departments." },
          { title: "GDRFA — Residency & Visa Fee Collection Operations", span: "2018 – 2023",
            desc: "Residency, visa and entry-permit fee collections averaging ~300 transactions a day " +
                  "and peaking at ~600 — including the Dubai International Airport operation as travel " +
                  "recovered post-COVID, with daily balancing, reconciliation and AML/KYC controls." },
          { title: "Corporate Client Support & Onboarding", span: "2016 – 2018",
            desc: "Corporate client onboarding, account opening and documentation against KYC and " +
                  "regulatory requirements, plus account servicing and query resolution with " +
                  "relationship managers and operations units." }
        ]
      }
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
     certificate    : OPTIONAL certificate IMAGE (jpg/png) shown on the detail
                 page before the official-certificate button.
     certificatePdf : OPTIONAL certificate PDF (embedded on the detail page).
                 Use this instead of `certificate` when the file is a PDF.
                 If neither is set, the page shows a note + the official link.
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
      certificatePdf: "assets/docs/fmva.pdf",
      image: "assets/img/badges/fmva.png"    // official badge icon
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
      certificatePdf: "assets/docs/fpap.pdf",
      image: "assets/img/badges/fpap.png"    // official badge icon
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
      verifyUrl: "https://www.coursera.org/account/accomplishments/professional-cert/J1KUSKJXQ65V",
      certificatePdf: "assets/docs/google-data-analytics.pdf",
      image: "assets/img/badges/google-data-analytics.png"    // official badge icon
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
      verifyUrl: "https://www.udacity.com/certificate/e/021e517a-4c8c-11ee-a6e3-7bbe3b77f0c1",
      certificatePdf: "assets/docs/power-bi.pdf",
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
     documents: OPTIONAL list of PDFs. The first is EMBEDDED (shown like a
                preview); all are listed as "View (PDF)" buttons. Each is
                { label: "Valuation output", file: "assets/docs/dcf-output.pdf" }.
     pdf      : OPTIONAL single report/model PDF -> a "View full model" button.
     downloads: OPTIONAL non-PDF files (e.g. .pbix, .xlsx) shown as download
                buttons. Each is { label: "Power BI file (.pbix)", file: "..." }.
     problem  : the challenge / context
     process  : how you approached it (can be an array for bullet points)
     solution : what you built / delivered
     result   : the outcome / impact

     To add another project later, copy a { ... } block and edit it.
     ----------------------------------------------------------------------- */
  projects: [
    {
      id: "business-valuation",
      name: "Business Valuation — DCF, Comparables & Football Field",
      category: "Financial Modeling · Valuation",
      year: "",
      summary: "A full valuation of a supermarket business triangulating DCF, comparable-company " +
               "and precedent-transaction analysis into a single football-field range.",
      // Headline shown on the home page "Featured work" card.
      highlight: "Valuation range $4.25–$13.48/share · 10 peer comps",
      tools: ["Excel", "DCF", "Comparable Company Analysis", "Precedent Transactions", "EV/EBITDA", "P/E"],
      documents: [
        { label: "Football field — valuation range summary", file: "assets/docs/bizval-football-field.pdf" },
        { label: "DCF model", file: "assets/docs/bizval-dcf.pdf" },
        { label: "Relative valuation — comparable companies", file: "assets/docs/bizval-relative.pdf" }
      ],
      problem:  "A supermarket business needed a defensible valuation. Any single method can " +
                "mislead, so the goal was a triangulated value range built from both market-based " +
                "and intrinsic approaches — not one number, but a well-supported range.",
      process:  [
        "Built a comparable-company analysis on 10 supermarket peers using EV/EBITDA and P/E (2022A & 2023F), applying median multiples to the target.",
        "Ran a precedent-transaction analysis for a market-based cross-check.",
        "Built a DCF with two terminal-value approaches — perpetuity growth and exit (terminal) multiple.",
        "Consolidated every method into a football-field chart to visualise the valuation range."
      ],
      solution: "An integrated valuation model that triangulates market-based (comparables, " +
                "precedents) and intrinsic (DCF) approaches, presented as a football-field chart " +
                "so a reader sees the full value range and where the methods agree.",
      result:   "Implied value ranged from ~US$4.25 to ~US$13.48 per share across methods, " +
                "converging on an average of ~US$8.77/share. Peer supermarkets traded at a median " +
                "of ~6.8x EV/EBITDA and ~15.4x P/E, anchoring the market-based view."
    },
    {
      id: "dcf-valuation-model",
      name: "DCF Valuation Model",
      category: "Financial Modeling · Valuation",
      year: "",
      summary: "A driver-based discounted-cash-flow model valuing a company from operating " +
               "assumptions to intrinsic share price, with scenario switching and sensitivity analysis.",
      highlight: "~44% implied upside identified · WACC 9.7%",
      tools: ["Excel", "DCF", "WACC", "Scenario Analysis", "Sensitivity Analysis"],
      // Output is embedded first (the money slide); model & inputs are viewable too.
      documents: [
        { label: "Valuation output & sensitivity dashboard", file: "assets/docs/dcf-output.pdf" },
        { label: "The model — forecast & DCF calculations", file: "assets/docs/dcf-model.pdf" },
        { label: "Input assumptions & scenario drivers", file: "assets/docs/dcf-input.pdf" }
      ],
      problem:  "A company needed an intrinsic valuation independent of market sentiment — and a " +
                "clear view of how sensitive that value is to the assumptions behind it. With the " +
                "stock trading at US$2.23, the question was whether it was under- or over-valued.",
      process:  [
        "Built a 5-year forecast (2023F–2027F) driven by sales-volume growth, pricing, CapEx, inflation and working-capital days (AR 45 / Inventory 25 / AP 40).",
        "Derived unlevered free cash flow and discounted it at a WACC of 9.7%.",
        "Estimated terminal value using the perpetuity-growth (Gordon) method at 2.0% terminal growth.",
        "Added a one-click Best / Base / Worst scenario switch and WACC × terminal-growth sensitivity tables."
      ],
      solution: "An integrated, driver-based DCF that flows from assumptions to enterprise value, " +
                "equity value, and value-per-share — with a scenario switch and live sensitivity " +
                "grids so decision-makers can see the value range, not just a single number.",
      result:   "Base-case intrinsic value of ~US$3.21/share versus a US$2.23 market price — about " +
                "44% implied upside — across a range of US$2.44 (worst) to US$4.65 (best). The " +
                "sensitivity dashboard maps value across WACC (7.7%–11.7%) and terminal growth (1%–3%)."
    },
    {
      id: "fpa-forecasting-model",
      name: "FP&A Budgeting & Forecasting Model (3-Statement)",
      category: "FP&A · Forecasting",
      year: "",
      summary: "An integrated quarterly budgeting & forecasting model linking the income statement, " +
               "cash flow and balance sheet, with margin analysis and trend charts.",
      highlight: "3-statement forecast · EBITDA margin 62% → 67%",
      tools: ["Advanced Excel", "3-Statement Modelling", "Forecasting", "Budgeting", "Margin Analysis"],
      documents: [
        { label: "Graphs — revenue, EBITDA & margin trends", file: "assets/docs/fpa-graphs.pdf" },
        { label: "Totals — income statement, cash flow & balance sheet", file: "assets/docs/fpa-totals.pdf" },
        { label: "The model", file: "assets/docs/fpa-model.pdf" }
      ],
      problem:  "Leadership needed a forward-looking budget and forecast that ties the P&L, cash " +
                "flow and balance sheet together — so the plan is internally consistent and the " +
                "profitability and cash impact of the assumptions are visible, not guessed.",
      process:  [
        "Built a quarterly forecast for 2024–2025 driven by revenue, COGS, SG&A and working-capital assumptions.",
        "Linked a full 3-statement model — income statement flows into cash flow and the balance sheet.",
        "Layered in tax (current and deferred) and a margin analysis (gross, EBITDA, net).",
        "Visualised the output with trend charts for revenue, EBITDA and margins."
      ],
      solution: "An integrated budgeting & forecasting model that produces a quarterly 3-statement " +
                "forecast with margin analysis and charts — a single, internally-consistent view of " +
                "where the business is heading and what it means for profit and cash.",
      result:   "Projects revenue growth from ~US$13.8m (2024) to ~US$19.6m (2025) with EBITDA margin " +
                "expanding from 62% to 67% and net margin from 45% to 48% — with the cash-flow and " +
                "balance-sheet impact fully linked, not just a standalone P&L."
    },
    {
      id: "construction-dashboard",
      name: "Construction Project & Cost Analysis Dashboard",
      category: "Dashboard · Cost Analysis",
      year: "",
      summary: "An Excel dashboard tracking a portfolio of construction projects — status, progress " +
               "and budget variance — with a detailed cost breakdown by category.",
      tools: ["Advanced Excel", "Dashboarding", "Cost Analysis", "Budget Variance"],
      images: [
        { src: "assets/img/projects/construction-1.png", caption: "Project portfolio & budget-variance overview" }
      ],
      downloads: [
        { label: "Excel model (.xlsx)", file: "assets/docs/construction-dashboard.xlsx" }
      ],
      problem:  "A contractor needed one view of every construction project — which are active, " +
                "delayed or complete, how far each has progressed, and whether they are over or under " +
                "budget — plus a clear picture of where the money actually goes.",
      process:  [
        "Built a project register capturing status, progress %, and planned vs actual budget per project.",
        "Rolled up portfolio KPIs — total / active / completed / delayed projects, average progress, planned vs actual budget and budget-variance %.",
        "Structured a detailed cost breakdown by category (labour, materials, equipment, utilities, overheads) down to item, unit, quantity and unit cost."
      ],
      solution: "An interactive Excel dashboard giving both a portfolio-level KPI view and a " +
                "drill-down cost analysis, so status, progress and budget variance are visible at a " +
                "glance and cost concentration is easy to see.",
      result:   "At-a-glance visibility of project status, progress and budget variance across the " +
                "portfolio, with cost broken down by category — supporting where to control spend and " +
                "which projects need attention."
    },
    {
      id: "waggle-dashboard",
      name: "Waggle — Pet Activity Analytics Dashboard (Power BI)",
      category: "Power BI · Analytics",
      year: "",
      summary: "A 3-page executive Power BI report for a smart-pet-collar company, analysing pet " +
               "activity, owner ratings and recommendations across US states.",
      tools: ["Power BI", "DAX", "Data Modelling", "Data Visualisation"],
      images: [
        { src: "assets/img/projects/waggle-1-home.png", caption: "Home — dogs vs cats & average daily-steps trend" },
        { src: "assets/img/projects/waggle-2-pets.png", caption: "Pets — state-level activity, house-size analysis & US map" },
        { src: "assets/img/projects/waggle-3-families.png", caption: "Families — owner ratings & recommendation split" }
      ],
      downloads: [
        { label: "Power BI file (.pbix)", file: "assets/docs/petshop-dashboard.pbix" }
      ],
      problem:  "Waggle — a smart pet-collar company — needed a clear, data-driven view of how pets " +
                "use their devices: activity levels, differences between dogs and cats, geographic " +
                "patterns, and how satisfied owners are, to guide product and marketing decisions.",
      process:  [
        "Modelled the pet-activity dataset (daily steps, ratings, demographics) and built the measures in DAX.",
        "Designed a 3-page report — an executive Home overview, a Pets detail page (state activity, house-size analysis, US map), and a Families page (ratings & recommendations).",
        "Added interactive slicers (city, state, date, gender, rating, household size) for self-service exploration."
      ],
      solution: "An interactive, executive-ready Power BI report with page navigation and slicers, " +
                "covering activity trends, geographic breakdowns and owner sentiment in one place.",
      result:   "Surfaced clear signals: average daily steps rose from ~8K (2018) to ~15K (2020), " +
                "dogs out-rated cats (4.69 average), and 86.9% of owners would recommend Waggle — a " +
                "solid evidence base for product and marketing focus."
    }
    // ↑ Add your next project as a new { ... } block above this line.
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
