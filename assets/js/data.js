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
    title:     "Treasury & Financial Operations · FP&A · Senior Accountant",
    tagline:   "FMVA & FPAP Certified · AED 60m+ a year collected & settled · Banking + Accounting",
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
    summarySub: "FMVA- & FPAP-certified, 10+ years at one of the UAE's leading banks — AED 100k–400k " +
                "collected and settled daily — alongside a Senior Accountant role running ERP, VAT and month-end.",

    // Small stats shown under the hero. Edit or remove any.
    stats: [
      { value: "AED 60m+", label: "Collected & settled a year" },
      { value: "10+",      label: "Years experience" },
      { value: "5",        label: "Certifications" }
    ],

    // Quick facts shown in the profile card on the home page.
    facts: [
      { k: "Open to",  v: "Treasury & Cash Ops · Financial Analyst / FP&A · Senior Accountant · Revenue Assurance" },
      { k: "Focus",    v: "Reconciliation & Revenue Assurance · Modeling · Reporting" },
      { k: "Tools",    v: "Horizon ERP · Power BI · SQL · Advanced Excel (VBA)" },
      { k: "Education", v: "B.Com Accounting — Alexandria University" }
    ],

    // Core competency groups shown on the home page.
    competencies: [
      { title: "Reconciliation, Settlement & Revenue Assurance",
        items: ["Daily Reconciliation & Settlement", "Revenue Assurance & Exception Management",
                "Government Fee Collection", "High-Volume Transaction Processing",
                "AML/KYC · CBUAE Compliance"] },
      { title: "Financial Planning & Analysis (FP&A)",
        items: ["3-Statement Modelling", "DCF Valuation", "Scenario & Sensitivity Analysis", "Budgeting & Forecasting"] },
      { title: "Accounting & Reporting",
        items: ["General Ledger · Horizon ERP", "UAE VAT Returns · Designated-Zone & Export Treatment",
                "E-Invoicing (integration testing)", "Month-End Close & Trial Balance",
                "Financial & Management Reporting", "Income Statement · Balance Sheet · Cash Flow",
                "Account Reconciliations", "Internal Controls"] },
      { title: "Data & Automation",
        items: ["Power BI", "SQL", "Power Query / Power Pivot / VBA", "Dashboard Development"] }
    ],

    // Work experience shown on the home page (most recent first).
    experience: [
      {
        company: "Al Amyal Mobile Trading",
        location: "Dubai Free Zone, UAE",
        span: "Q3 2026 – Present",
        title: "Senior Accountant (part-time, concurrent with the CBD role)",
        roles: [
          { title: "General Ledger, VAT & Month-End — Mobile Handset Trading", span: "Q3 2026 – Present",
            desc: "Own the general ledger in Horizon ERP for a free-zone handset import/export " +
                  "business — purchases, sales, landed costs, inventory movements and supplier " +
                  "and customer settlements. Prepare and file UAE VAT returns, applying " +
                  "designated-zone and export treatment to cross-border handset movements. Run " +
                  "bank, supplier and customer reconciliations through to trial balance, and " +
                  "report monthly on margin by product line, aged receivables and payables, and " +
                  "cash position. Part of the project team integrating e-invoicing into Horizon " +
                  "through its testing phase, validating invoice data against ledger and VAT records." }
        ]
      },
      {
        company: "Commercial Bank of Dubai (CBD)",
        location: "Dubai, UAE",
        span: "Jan 2016 – Present",
        // Job title plus the mandate it covers. He guides colleagues and is the
        // operational reference point — he does not line-manage anyone, so never
        // write "leads a team" or "manages" here.
        title: "Senior Officer — Government Services Financial Operations & Reporting (Dubai Civil Defence Mandate)",
        roles: [
          { title: "Dubai Civil Defence (DCD) — Fee Collection, Settlement & Reporting", span: "2023 – Present",
            desc: "CBD is the appointed collection and settlement agent for Dubai Government " +
                  "departments, and I run the DCD fee-income channel: AED 100,000–400,000 " +
                  "collected daily — roughly AED 60m+ a year — assessed against DCD tariff rules " +
                  "including multi-variable built-up-area drawing-approval fees, then reconciled " +
                  "and settled with end-of-day balancing and no unreconciled leakage across core " +
                  "banking ledgers, CBUAE standards and municipal systems. I guide 5 colleagues " +
                  "(2 at head office, 3 across service locations) as the operational reference " +
                  "point for both CBD staff and DCD officers, reporting into CBD's verification " +
                  "team, and I'm the sole finance contact for internal and external audit queries, " +
                  "departmental balance queries, refunds and dispute escalations. I produce daily " +
                  "and periodic collection reporting for bank management plus the annual " +
                  "transaction analysis supplied to each of DCD's eight departments." },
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
    ],

    // Narrative shown above the experience timeline — the career story.
    journey: {
      heading: "Ten years moving public money, and a deliberate build into accounting and analysis",
      paragraphs: [
        "I joined Commercial Bank of Dubai in 2016 on the corporate side, onboarding business " +
        "clients and clearing their documentation against KYC and CBUAE requirements. Two years " +
        "in, I moved into the bank's government services channel — and that's where the scale " +
        "changed. On the GDRFA mandate I handled residency, visa and entry-permit fee collection " +
        "averaging around 300 transactions a day, peaking near 600 during the post-COVID travel " +
        "recovery at Dubai International Airport, where every transaction ran against a hard " +
        "daily cut-off and still had to balance.",

        "In 2023 I moved onto the Dubai Civil Defence mandate, where CBD acts as the appointed " +
        "collection and settlement agent for the department. Today I run that fee-income channel: " +
        "AED 100,000 to 400,000 collected daily — roughly AED 60m+ a year — assessed against DCD " +
        "tariff rules including multi-variable, built-up-area-based drawing-approval fees, then " +
        "reconciled and settled with end-of-day balancing and no unreconciled leakage across core " +
        "banking ledgers, CBUAE standards and municipal systems. I guide five colleagues across " +
        "head office and the service locations as the operational reference point for both CBD " +
        "staff and DCD officers, and I'm the sole finance contact for audit queries, departmental " +
        "balance queries, refunds and dispute escalations. I produce the daily and periodic " +
        "collection reporting bank management reads, plus the annual transaction analysis each of " +
        "DCD's eight departments relies on. Along the way I rebuilt the recurring reconciliation " +
        "and reporting pack in Advanced Excel, Power Query and VBA — over 40% less manual " +
        "preparation time, data-entry error out of the cycle, and capacity freed without adding " +
        "headcount.",

        "In 2026 I took on a second, part-time role as Senior Accountant at Al Amyal Mobile " +
        "Trading, a free-zone handset import/export business — deliberately, to close the one " +
        "gap the banking side couldn't. It put me in a general ledger end to end: purchases, " +
        "sales, landed costs, inventory movements and settlements in Horizon ERP, UAE VAT returns " +
        "with designated-zone and export treatment, reconciliations through to trial balance, and " +
        "monthly reporting on margin by product line, aged receivables and payables and cash " +
        "position. I'm also part of the project team integrating e-invoicing into Horizon, working " +
        "through its testing phase to validate invoice data against the ledger and VAT records. " +
        "The bank gives me scale and control; this gives me the full accounting cycle.",

        "What I didn't want was to stay purely operational. So I built the analytical side " +
        "deliberately: FMVA and FPAP from CFI, the Google Data Analytics certificate, and a " +
        "Power BI nanodegree — then proved it in work you can actually open. A three-statement " +
        "budgeting and forecasting model, a DCF valuation with scenario switching and " +
        "sensitivity grids, a full business valuation triangulating DCF, comparable companies " +
        "and precedent transactions into a football-field range, and cost and performance " +
        "dashboards in Power BI. The operations background taught me where numbers come from " +
        "and how they break. The modelling taught me what to do with them. I'm looking for a " +
        "role that uses both."
      ],
      glance: [
        "AED 100k–400k collected and settled daily — roughly AED 60m+ a year",
        "10+ years at Commercial Bank of Dubai · two Dubai government mandates",
        "Guides 5 colleagues as the operational reference point for CBD and DCD",
        "Senior Accountant at Al Amyal Mobile Trading — Horizon ERP, UAE VAT, month-end",
        "8 DCD departments supplied with annual transaction analysis",
        "Reconciliation pack rebuilt in Excel / Power Query / VBA — 40%+ less manual prep",
        "5 certifications · 5 published models and dashboards"
      ]
    },

    // Click-to-select capability cards. Each shows how the same ten years map
    // onto a different target role. Keep these grounded in real work.
    roleBoxes: [
      {
        id: "accountant", icon: "🧮", title: "Accountant",
        text: "Most of my day is accounting control work. I own the revenue side of a government " +
              "fee mandate: calculating fees against published tariff rules, posting them " +
              "accurately, reconciling bank and cash balances daily at 150–600 transactions, and " +
              "clearing variances, pending items and settlement mismatches before they age. I " +
              "investigate refund claims and fee discrepancies end to end, and I'm the finance " +
              "contact when internal or external audit has a question about a balance. My B.Com " +
              "is in Accounting, and the financial statements I work with analytically — P&L, " +
              "balance sheet, cash flow, accruals and adjusting entries — are the same ones I " +
              "build in my three-statement model. Alongside the bank I hold a Senior Accountant " +
              "role at a free-zone trading company, where I run the general ledger end to end in " +
              "Horizon ERP — purchases, sales, landed costs and inventory — file UAE VAT returns " +
              "with designated-zone and export treatment, reconcile through to trial balance, and " +
              "report monthly on margin, aged receivables and payables and cash position. I'm " +
              "also on the project team integrating e-invoicing into Horizon, through its testing " +
              "phase. Reconciliation discipline at volume from the bank, the full accounting cycle " +
              "from the trading side."
      },
      {
        id: "analyst", icon: "📈", title: "Financial Analyst",
        text: "The analysis started as part of the job and became the thing I built a career " +
              "plan around. For DCD's eight departments I produce the annual transaction " +
              "analysis — volumes, revenue variances and fee breakdowns — and the daily and " +
              "monthly reporting that senior management reads. Outside the role I've built the " +
              "work that proves the rest: a quarterly three-statement budgeting and forecasting " +
              "model linking P&L, cash flow and balance sheet; a driver-based DCF with a " +
              "Best/Base/Worst scenario switch and WACC × terminal-growth sensitivity tables; " +
              "and a full business valuation triangulating DCF, ten listed comparables and " +
              "precedent transactions into a defensible value range. FMVA and FPAP certified, " +
              "fluent in Power BI and SQL. Every model is published — you can open them and " +
              "check the logic."
      },
      {
        id: "operations", icon: "🏦", title: "Bank Operations & Reporting",
        text: "I've run front-line financial operations for two separate Dubai government " +
              "mandates, each with its own systems, service rules and controls. On GDRFA that " +
              "meant residency and visa fee collection at roughly 300 transactions a day, " +
              "peaking near 600 through the airport operation as travel recovered, with daily " +
              "balancing that had to be right the first time. On DCD I run the fee-income " +
              "channel at AED 100k–400k a day, and I'm the operational reference point the " +
              "channel runs through — guiding five colleagues across head office and the service " +
              "locations, and the point both CBD staff and DCD officers come to when something " +
              "doesn't reconcile. Throughout: AML/KYC screening, CBUAE regulatory compliance, " +
              "exception management, and reporting that goes to both bank management and " +
              "government stakeholders. I know what high-volume processing does to data quality, " +
              "and I've automated the controls that catch it."
      },
      {
        id: "treasury", icon: "💰", title: "Treasury & Cash Operations",
        text: "The DCD mandate is, in practice, a daily treasury operation. AED 100,000 to " +
              "400,000 comes in each day and has to be positioned, balanced and settled to the " +
              "department against a same-day cut-off — roughly AED 60m+ a year moving through " +
              "the channel. That means a live daily cash position, end-of-day balancing with no " +
              "unreconciled leakage across core banking ledgers and municipal systems, bank " +
              "reconciliation as a daily discipline rather than a month-end exercise, and " +
              "settlement under time pressure where a break has to be found and cleared the same " +
              "day. On the trading side I manage cash position reporting and supplier and " +
              "customer settlement cycles, and cash-flow forecasting is built into the FP&A and " +
              "DCF models I've published."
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
    },
    {
      id: "ai-for-finance",
      name: "AI for Finance Specialization (Forecasting & Workflows)",
      issuer: "Corporate Finance Institute (CFI)",
      year: "",
      summary: "Applying AI to financial forecasting and finance workflows.",
      about: "A CFI specialization covering how AI is applied inside finance — forecasting " +
             "techniques, automating repetitive finance workflows, and using AI tooling " +
             "alongside existing models and reporting processes.",
      skills: ["AI for Finance", "Forecasting", "Workflow Automation"],
      // TODO: add the credential URL from your CFI account (credentials.corporatefinanceinstitute.com).
      verifyUrl: "",
      // TODO: add the certificate PDF as assets/docs/ai-for-finance.pdf if you want it embedded.
      certificatePdf: "",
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
    { icon: "🧾", title: "Accounting, VAT & E-Invoicing Support",
      desc: "Bookkeeping, UAE VAT returns and e-invoicing readiness for free-zone trading companies." },
    { icon: "🤝", title: "Consulting / Hiring / Contract",
      desc: "Full-time roles, freelance engagements, or advisory on finance operations." }
  ]
};
