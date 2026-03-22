// Helper to generate generic authentic topic structure
const createAuthenticTopic = (id, title, notes, subjectLevel, subjectName) => {
    const specimenLink = subjectLevel === 'O' 
        ? 'https://www.zimsec.co.zw/examinations/o-level-specimen-papers/'
        : 'https://www.zimsec.co.zw/examinations/a-level-specimen-papers/';
    
    return {
        id,
        title,
        notes: `<h4>${title} - ZIMSEC Syllabus</h4><p>${notes}</p><p class="mt-4"><a href="https://www.zimsec.co.zw/e-learning/" target="_blank" style="color:var(--primary); font-weight:bold;">📚 View ZIMSEC E-Learning Content</a></p>`,
        papers: [ 
            { year: "Specimen", name: "ZIMSEC Specimen Paper 1", link: specimenLink },
            { year: "Specimen", name: "ZIMSEC Specimen Paper 2", link: specimenLink }
        ],
        quiz: [ { q: `Test question on ${title}?`, options: ["Option A", "Option B", "Option C", "Option D"], answer: 0 } ]
    };
};

const subjectsData = {
    // ==========================================
    // O-LEVEL SUBJECTS (Top 10)
    // ==========================================
    "o-maths": {
        id: "o-maths", name: "Mathematics", level: "O", icon: "📐", color: "#3b82f6",
        description: "Master O-Level algebra, geometry, statistics, and number systems.",
        topics: [
            createAuthenticTopic("o-maths-1", "1. Number", "Operations with integers, decimals, fractions, standard form, and percentages.", "O", "Mathematics"),
            createAuthenticTopic("o-maths-2", "2. Sets & Vectors", "Set notation, Venn diagrams, vector translation and magnitude.", "O", "Mathematics"),
            createAuthenticTopic("o-maths-3", "3. Algebra & Graphs", "Factorisation, quadratic equations, inequalities, and coordinate geometry.", "O", "Mathematics"),
            createAuthenticTopic("o-maths-4", "4. Geometry & Mensuration", "Circle theorems, trigonometry (SOH CAH TOA), area, and volume.", "O", "Mathematics"),
            createAuthenticTopic("o-maths-5", "5. Statistics & Probability", "Histograms, cumulative frequency, mean/median/mode, and mutually exclusive events.", "O", "Mathematics")
        ]
    },
    "o-english": {
        id: "o-english", name: "English Language", level: "O", icon: "📝", color: "#64748b",
        description: "Comprehension, summary, and composition skills.",
        topics: [
            createAuthenticTopic("o-eng-1", "1. Comprehension", "Reading for meaning, inference, and vocabulary in context.", "O"),
            createAuthenticTopic("o-eng-2", "2. Summary", "Identifying salient points and writing concise summaries.", "O"),
            createAuthenticTopic("o-eng-3", "3. Composition", "Narrative, descriptive, and argumentative essays.", "O"),
            createAuthenticTopic("o-eng-4", "4. Register & Situational", "Formal vs informal letters, reports, and speeches.", "O")
        ]
    },
    "o-science": {
        id: "o-science", name: "Combined Science", level: "O", icon: "🔬", color: "#14b8a6",
        description: "Core concepts in Biology, Chemistry, and Physics.",
        topics: [
            createAuthenticTopic("o-sci-1", "1. Biology: Cells & Nutrition", "Plant and animal cells, specialized cells, human digestion.", "O"),
            createAuthenticTopic("o-sci-2", "2. Chemistry: Matter", "States of matter, atomic structure, and the Periodic Table.", "O"),
            createAuthenticTopic("o-sci-3", "3. Physics: Forces & Energy", "Newton's laws, kinetic and potential energy, heat transfer.", "O")
        ]
    },
    "o-history": {
        id: "o-history", name: "History", level: "O", icon: "🏛️", color: "#b45309",
        description: "Southern African and International History.",
        topics: [
            createAuthenticTopic("o-hist-1", "1. Early Societies", "Great Zimbabwe, Mutapa State, and Rozvi State.", "O"),
            createAuthenticTopic("o-hist-2", "2. Colonisation", "The scramble for Africa and the colonization of Zimbabwe.", "O"),
            createAuthenticTopic("o-hist-3", "3. Liberation Struggle", "First and Second Chimurenga.", "O"),
            createAuthenticTopic("o-hist-4", "4. International Relations", "World War 1, League of Nations, and World War 2.", "O")
        ]
    },
    "o-geography": {
        id: "o-geography", name: "Geography", level: "O", icon: "🌍", color: "#22c55e",
        description: "Physical and Human Geography.",
        topics: [
            createAuthenticTopic("o-geo-1", "1. Weather & Climate", "Weather instruments, climatic regions, and climate change.", "O"),
            createAuthenticTopic("o-geo-2", "2. Landforms", "River processes, plate tectonics, and coastal features.", "O"),
            createAuthenticTopic("o-geo-3", "3. Settlement & Population", "Urbanisation, population pyramids, and migration.", "O"),
            createAuthenticTopic("o-geo-4", "4. Resources & Economy", "Mining, agriculture, and sustainable development.", "O")
        ]
    },
    "o-commerce": {
        id: "o-commerce", name: "Commerce", level: "O", icon: "🛒", color: "#f97316",
        description: "Trade, business organizations, and finance.",
        topics: [
            createAuthenticTopic("o-com-1", "1. Production", "Primary, secondary, and tertiary production.", "O"),
            createAuthenticTopic("o-com-2", "2. Trade & Retail", "Wholesalers, retailers, and international trade.", "O"),
            createAuthenticTopic("o-com-3", "3. Finance & Banking", "Commercial banks, central bank, and means of payment.", "O"),
            createAuthenticTopic("o-com-4", "4. Transport & Communication", "Modes of transport, logistics, and business communication.", "O")
        ]
    },
    "o-accounts": {
        id: "o-accounts", name: "Princ. of Accounts", level: "O", icon: "📊", color: "#6366f1",
        description: "Ledgers, trial balances, and financial statements.",
        topics: [
            createAuthenticTopic("o-acc-1", "1. Books of Original Entry", "Cash book, sales/purchases journals.", "O"),
            createAuthenticTopic("o-acc-2", "2. Ledgers", "Double-entry bookkeeping and balancing accounts.", "O"),
            createAuthenticTopic("o-acc-3", "3. Trial Balance & Errors", "Extracting a trial balance and correcting errors (suspense accounts).", "O"),
            createAuthenticTopic("o-acc-4", "4. Final Accounts", "Trading account, profit and loss, and balance sheet.", "O")
        ]
    },
    "o-biology": {
        id: "o-biology", name: "Biology", level: "O", icon: "🧬", color: "#10b981",
        description: "Cells, human body systems, and ecosystems.",
        topics: [
            createAuthenticTopic("o-bio-1", "1. Cells & Enzymes", "Cell structure, osmosis, and enzyme action.", "O"),
            createAuthenticTopic("o-bio-2", "2. Plant Nutrition", "Photosynthesis, leaf structure, and mineral requirements.", "O"),
            createAuthenticTopic("o-bio-3", "3. Human Transport", "Heart, blood vessels, and circulation.", "O"),
            createAuthenticTopic("o-bio-4", "4. Reproduction", "Sexual and asexual reproduction in plants and humans.", "O")
        ]
    },
    "o-shona": {
        id: "o-shona", name: "Shona / Ndebele", level: "O", icon: "🗣️", color: "#eab308",
        description: "Local language, literature, and culture.",
        topics: [
            createAuthenticTopic("o-lang-1", "1. Rurimi (Language)", "Zvirungamutauro, tsumo, neshumo.", "O"),
            createAuthenticTopic("o-lang-2", "2. Nhetembo (Poetry)", "Analysis of traditional and modern poetry.", "O"),
            createAuthenticTopic("o-lang-3", "3. Nganonyorwa (Prose)", "Analyzing novels, plot, and characterization.", "O")
        ]
    },
    "o-agriculture": {
        id: "o-agriculture", name: "Agriculture", level: "O", icon: "🌾", color: "#84cc16",
        description: "Crop husbandry, animal husbandry, and farm machinery.",
        topics: [
            createAuthenticTopic("o-agr-1", "1. Soil Science", "Soil composition, fertility, and conservation.", "O"),
            createAuthenticTopic("o-agr-2", "2. Crop Production", "Maize, tobacco, and cotton cultivation.", "O"),
            createAuthenticTopic("o-agr-3", "3. Animal Production", "Cattle, poultry husbandry, and disease control.", "O"),
            createAuthenticTopic("o-agr-4", "4. Farm Structures", "Fencing, farm buildings, and machinery.", "O")
        ]
    },

    // ==========================================
    // A-LEVEL SUBJECTS (Top 10)
    // ==========================================
    "a-maths": {
        id: "a-maths", name: "Mathematics", level: "A", icon: "📈", color: "#2563eb",
        description: "Pure Mathematics, Mechanics, and Statistics.",
        topics: [
            createAuthenticTopic("a-maths-1", "1. Pure Mathematics: Algebra", "Polynomials, partial fractions, and binomial expansion.", "A"),
            createAuthenticTopic("a-maths-2", "2. Pure Mathematics: Calculus", "Differentiation, integration, and differential equations.", "A"),
            createAuthenticTopic("a-maths-3", "3. Mechanics", "Kinematics, Newton's laws of motion, and projectiles.", "A"),
            createAuthenticTopic("a-maths-4", "4. Statistics", "Probability distributions, normal distribution, and hypothesis testing.", "A")
        ]
    },
    "a-physics": {
        id: "a-physics", name: "Physics", level: "A", icon: "🚀", color: "#8b5cf6",
        description: "Advanced forces, quantum mechanics, and fields.",
        topics: [
            createAuthenticTopic("a-phys-1", "1. Physical Quantities & Kinematics", "Vectors, scalar quantities, equations of motion.", "A"),
            createAuthenticTopic("a-phys-2", "2. Dynamics & Work", "Conservation of momentum, work, energy, and power.", "A"),
            createAuthenticTopic("a-phys-3", "3. Waves", "Superposition, interference, and stationary waves.", "A"),
            createAuthenticTopic("a-phys-4", "4. Electricity & Magnetism", "DC circuits, magnetic fields, and electromagnetic induction.", "A")
        ]
    },
    "a-chemistry": {
        id: "a-chemistry", name: "Chemistry", level: "A", icon: "⚗️", color: "#ea580c",
        description: "Physical, Inorganic, and Organic Chemistry details.",
        topics: [
            createAuthenticTopic("a-chem-1", "1. Atoms, Molecules, Stoichiometry", "Mole concept, balancing equations.", "A"),
            createAuthenticTopic("a-chem-2", "2. Physical Chemistry: Equilibria", "Le Chatelier's principle, acid-base equilibria.", "A"),
            createAuthenticTopic("a-chem-3", "3. Inorganic Chemistry", "Periodicity, transition elements, and group chemistry.", "A"),
            createAuthenticTopic("a-chem-4", "4. Organic Chemistry", "Alkanes, alkenes, alcohols, and reaction mechanisms.", "A")
        ]
    },
    "a-biology": {
        id: "a-biology", name: "Biology", level: "A", icon: "🌿", color: "#059669",
        description: "Biochemistry, genetics, and physiology deeper dive.",
        topics: [
            createAuthenticTopic("a-bio-1", "1. Cell Structure & Biochemistry", "Microscopy, carbohydrates, lipids, and proteins.", "A"),
            createAuthenticTopic("a-bio-2", "2. Enzymes", "Mode of action, kinetics, and inhibitors.", "A"),
            createAuthenticTopic("a-bio-3", "3. Transport & Gas Exchange", "Mammalian heart, plant transport, and respiration.", "A"),
            createAuthenticTopic("a-bio-4", "4. Genetics & Evolution", "Inheritance patterns, mutations, and natural selection.", "A")
        ]
    },
    "a-accounts": {
        id: "a-accounts", name: "Accounting", level: "A", icon: "📒", color: "#4f46e5",
        description: "Advanced financial and management accounting.",
        topics: [
            createAuthenticTopic("a-acc-1", "1. Financial Accounting Basics", "Accounting concepts, conventions, and regulatory frameworks.", "A"),
            createAuthenticTopic("a-acc-2", "2. Partnership & Company Accounts", "Appropriation accounts, issue of shares, limited companies.", "A"),
            createAuthenticTopic("a-acc-3", "3. Cost Accounting", "Marginal costing, absorption costing, and break-even analysis.", "A"),
            createAuthenticTopic("a-acc-4", "4. Capital Investment Appraisal", "NPV, IRR, and payback period.", "A")
        ]
    },
    "a-business": {
        id: "a-business", name: "Business Studies", level: "A", icon: "🏢", color: "#06b6d4",
        description: "Marketing, operations, and strategic management.",
        topics: [
            createAuthenticTopic("a-bus-1", "1. Business Enterprise", "Types of businesses, stakeholders, and objectives.", "A"),
            createAuthenticTopic("a-bus-2", "2. Human Resources", "Motivation, leadership, and human resource management.", "A"),
            createAuthenticTopic("a-bus-3", "3. Marketing", "Market research, marketing mix, and product life cycle.", "A"),
            createAuthenticTopic("a-bus-4", "4. Operations & Finance", "Capacity utilization, lean production, and sources of finance.", "A")
        ]
    },
    "a-economics": {
        id: "a-economics", name: "Economics", level: "A", icon: "📉", color: "#e11d48",
        description: "Microeconomics and Macroeconomics theory.",
        topics: [
            createAuthenticTopic("a-eco-1", "1. Basic Economic Ideas", "Scarcity, choice, and opportunity cost.", "A"),
            createAuthenticTopic("a-eco-2", "2. Price System (Micro)", "Demand, supply, elasticity, and market equilibrium.", "A"),
            createAuthenticTopic("a-eco-3", "3. Market Failure", "Externalities, public goods, and merit goods.", "A"),
            createAuthenticTopic("a-eco-4", "4. Macroeconomic Intervention", "Inflation, unemployment, fiscal and monetary policies.", "A")
        ]
    },
    "a-geography": {
        id: "a-geography", name: "Geography", level: "A", icon: "🗺️", color: "#059669",
        description: "Advanced physical systems and human environments.",
        topics: [
            createAuthenticTopic("a-geo-1", "1. Hydrology & Fluvial Geomorphology", "Drainage basins, river channels, and flooding.", "A"),
            createAuthenticTopic("a-geo-2", "2. Atmosphere & Weather", "Energy budgets, global circulation, and weather systems.", "A"),
            createAuthenticTopic("a-geo-3", "3. Population Change", "Demographic transition, population policies.", "A"),
            createAuthenticTopic("a-geo-4", "4. Settlement Dynamics", "Urbanization, rural settlement, and urban renewal.", "A")
        ]
    },
    "a-history": {
        id: "a-history", name: "History", level: "A", icon: "📜", color: "#92400e",
        description: "In-depth historical analysis and historiography.",
        topics: [
            createAuthenticTopic("a-hist-1", "1. Pre-Colonial Africa", "State formation, trade, and traditional societies.", "A"),
            createAuthenticTopic("a-hist-2", "2. European History (1789-1917)", "French Revolution, Industrial Revolution, Russian Revolution.", "A"),
            createAuthenticTopic("a-hist-3", "3. History of Southern Africa", "Mfecane, discovery of minerals, and imperialism.", "A"),
            createAuthenticTopic("a-hist-4", "4. Post-Colonial Developments", "African nationalism, independence movements, and neo-colonialism.", "A")
        ]
    },
    "a-literature": {
        id: "a-literature", name: "Lit. in English", level: "A", icon: "📚", color: "#475569",
        description: "Poetry, Prose, and Drama analysis.",
        topics: [
            createAuthenticTopic("a-lit-1", "1. Prose", "Analysis of selected classical and contemporary novels.", "A"),
            createAuthenticTopic("a-lit-2", "2. Poetry", "Critical appreciation of form, structure, and themes in poetry.", "A"),
            createAuthenticTopic("a-lit-3", "3. Drama", "Study of plays, stagecraft, characterization, and dramatic unities.", "A"),
            createAuthenticTopic("a-lit-4", "4. Unseen Texts", "Practical criticism of unseen prose and poetry.", "A")
        ]
    }
};
