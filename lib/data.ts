export const profile = {
  name: "Venkata Sai Vikram Karthik Krovi",
  shortName: "Vikram Karthik",
  initials: "VK",
  profileImage: "/profile.png",
  roles: [
    "Data Analyst",
    "Data Science Enthusiast",
    "Python Developer",
    "Machine Learning Learner",
  ],
  roleLine: "Data Analyst | Data Science Enthusiast | Python Developer",
  tagline: "Transforming Data into Actionable Insights",
  location: "Hyderabad, India",
  email: "vkarthik560@gmail.com",
  phone: "+91 7287982697",
  linkedin: "https://linkedin.com/in/vikram-karthik-04a9212a9",
  github: "https://github.com/vickykarthik17",
  resumeFile: "/resume-vikram-karthik-krovi.pdf",
};

export const heroStats = [
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 3, suffix: "", label: "Internships Completed" },
  { value: 10000, suffix: "+", label: "OHLC Data Points Processed" },
  { value: 0, label: "ML & Analytics Projects", isText: true, text: "ML & Analytics" },
];

export const aboutSummary =
  "Computer Science graduate skilled in Python, Java, SQL, and web technologies with hands-on experience in full-stack development, ETL pipeline development, RESTful API integration, and cloud deployments on AWS and Vercel. Experienced across three internships building financial data pipelines, ML models, and interactive dashboards. Actively seeking opportunities in Data Analytics, Python Development, Business Intelligence, and Data Science.";

export const aboutStrengths = [
  "Python ETL pipelines & time-series financial data analysis",
  "Full-stack development with React, Spring Boot, and REST APIs",
  "Exploratory data analysis, ML modelling & data visualization",
  "Cloud-based deployments on AWS, Vercel, and Render",
];

export const careerGoals = [
  "Secure an entry-level Data Analyst or Data Scientist role",
  "Build production-grade analytics solutions at scale",
  "Contribute to data-driven decision making in cross-functional teams",
];

export const aboutCards = [
  {
    title: "Data Analysis",
    description: "EDA, data cleaning, statistical analysis, and insight generation from complex datasets.",
    icon: "BarChart3",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Machine Learning",
    description: "Regression, classification, clustering, and model evaluation with Scikit-Learn.",
    icon: "Brain",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    title: "Data Visualization",
    description: "Power BI, Tableau, Matplotlib, Seaborn, and Plotly for compelling visual narratives.",
    icon: "LineChart",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Cloud & Data Engineering",
    description: "AWS S3, Glue, RDS, and ETL pipelines for scalable data processing.",
    icon: "Cloud",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
];

export const skillCategories = [
  {
    title: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 88 },
      { name: "JavaScript", level: 80 },
      { name: "Java", level: 72 },
      { name: "R", level: 68 },
    ],
  },
  {
    title: "Data Analysis",
    icon: "Database",
    skills: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 85 },
      { name: "Statistics", level: 82 },
      { name: "Data Cleaning", level: 88 },
      { name: "EDA", level: 90 },
    ],
  },
  {
    title: "Data Visualization",
    icon: "PieChart",
    skills: [
      { name: "Power BI", level: 85 },
      { name: "Tableau", level: 78 },
      { name: "Matplotlib", level: 88 },
      { name: "Seaborn", level: 86 },
      { name: "Plotly", level: 80 },
    ],
  },
  {
    title: "Machine Learning",
    icon: "Brain",
    skills: [
      { name: "Scikit-Learn", level: 85 },
      { name: "Regression", level: 82 },
      { name: "Classification", level: 84 },
      { name: "Clustering", level: 80 },
      { name: "Model Evaluation", level: 83 },
    ],
  },
  {
    title: "Databases",
    icon: "Server",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 82 },
      { name: "SQLite", level: 78 },
    ],
  },
  {
    title: "Web, Cloud & Tools",
    icon: "Wrench",
    skills: [
      { name: "React", level: 82 },
      { name: "AWS", level: 78 },
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "Jupyter Notebook", level: 92 },
      { name: "VS Code", level: 90 },
    ],
  },
];

export const projects = [
  {
    title: "Jetfyx - A Financial Candlestick Charting Platform",
    description:
      "Built a full-stack candlestick charting application at NAFA BARTER using Python and Javascript, processing 10,000+ OHLC data points in real-time for financial market visualization with dynamic filtering and multiple chart types.",
    highlights: [
      "10,000+ OHLC data points processed in real-time",
      "RESTful Python API reduced fetch latency by ~30%",
      "5+ chart types: candlestick, line, bar & more",
      "Python ETL pipelines for OHLC data transformation",
    ],
    stack: ["Python", "React", "REST API", "ETL", "JavaScript"],
    metric: "Real-time financial visualization",
  
    demo: "http://89.116.20.215:3009/",
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "PetConnect | Full-Stack Pet Adoption Platform",
    description:
      "Built a full-stack pet adoption and community platform enabling pet listings, adoption management, and user interaction through a responsive web interface deployed on Vercel and Render.",
    highlights: [
      "RESTful APIs with Spring Boot authentication",
      "MongoDB Atlas for scalable data management",
      "Adoption workflows & community features",
      "Cloud deployment on Vercel & Render",
    ],
    stack: ["React", "Spring Boot", "MongoDB", "Vercel"],
    metric: "Full-stack cloud platform",
    github: "https://github.com/vickykarthik17",
    demo: "https://petconnectproject-3tor99hh0-vickykarthik17s-projects.vercel.app/",
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Sales Data Automation & Insights Dashboard",
    description:
      "Automated data cleaning, aggregation, and KPI computation pipelines in Python and SQL, delivering Power BI dashboards for stakeholder decision-making.",
    highlights: [
      "~30% reduction in manual reporting effort",
      "Automated KPI computation pipelines",
      "Power BI dashboards for stakeholders",
      "End-to-end data cleaning & aggregation",
    ],
    stack: ["Python", "SQL", "Power BI", "MS Excel"],
    metric: "30% less manual effort",
    github: "https://github.com/vickykarthik17",
    demo: "#",
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "Diwali Sales Data Analysis",
    description:
      "Performed exploratory data analysis on retail sales data to identify customer segments and purchasing trends, building interactive dashboards with QA checks.",
    highlights: [
      "Analyzed 1,000+ transactions",
      "~15% improvement in targeting efficiency",
      "Customer segment identification",
      "Interactive Power BI dashboards",
    ],
    stack: ["Python", "Pandas", "Power BI", "Matplotlib"],
    metric: "1,000+ transactions analyzed",
    github: "https://github.com/vickykarthik17/Diwali-Sales-EDA",
    demo: "https://htmlpreview.github.io/?https://github.com/vickykarthik17/Diwali-Sales-EDA/blob/main/Diwali_Sales_Analysis.html",
    color: "from-orange-500 to-amber-600",
  },
  {
    title: "Movie Recommendation System",
    description:
      "Built a recommendation engine using machine learning techniques to suggest personalized movie recommendations based on user preferences and similarity scoring.",
    highlights: [
      "Similarity-based prediction algorithms",
      "Scikit-Learn ML implementation",
      "Personalized recommendation engine",
      "Interactive user-facing interface",
    ],
    stack: ["Python", "Scikit-Learn", "Pandas", "NumPy"],
    metric: "ML-powered recommendations",
    github: "https://github.com/vickykarthik17",
    demo: "#",
    color: "from-rose-500 to-pink-600",
  },
  {
    title: "AWS Data Engineering Pipeline",
    description:
      "Designed end-to-end AWS ETL pipelines for data ingestion, transformation, and storage on S3, with Python and Bash automation scripts for cloud infrastructure.",
    highlights: [
      "~20% improvement in data retrieval efficiency",
      "AWS S3 ingestion & storage",
      "Python & Bash automation scripts",
      "CI/CD pipeline deployment support",
    ],
    stack: ["AWS", "Python", "Bash", "SQL"],
    metric: "Cloud ETL pipeline",
    github: "https://github.com/vickykarthik17",
    demo: "#",
    color: "from-sky-500 to-indigo-600",
  },
];

export const experience = [
  {
    role: "Python Developer Intern",
    org: "NAFA BARTER Pvt Ltd",
    location: "Hyderabad, India (Hybrid)",
    period: "Mar 2026 - Apr 2026",
    link: "http://89.116.20.215:3009/",
    points: [
      "Developed a full-stack candlestick charting application using Python and React, processing 10,000+ OHLC data points in real-time for financial market visualization.",
      "Built Python ETL pipelines to clean, preprocess, and transform OHLC financial datasets, automating workflows and accelerating data processing.",
      "Built a RESTful API backend with Python to serve time-series financial data, reducing frontend data fetch latency by approximately 30%.",
      "Integrated a real-time data pipeline supporting 5+ chart types (candlestick, line, bar) with dynamic filtering and a responsive UI.",
      "Performed time-series analysis on candlestick data in a Linux environment; produced structured analysis reports for the engineering team.",
      "Refactored data ingestion pipelines using Git version control; contributed to code reviews ensuring clean, secure, and maintainable code.",
    ],
  },
  {
    role: "Data Science Intern",
    org: "Prodigy InfoTech",
    location: "Remote",
    period: "Jun 2024 - Jul 2024",
    link: "https://github.com/vickykarthik17/Prodigy_DS_1",
    points: [
      "Performed Exploratory Data Analysis (EDA) and data preprocessing on structured datasets using Python, Pandas, and NumPy.",
      "Processed and cleaned 50,000+ records, resolving data integrity issues and improving data quality by ~20%.",
      "Built and tuned Scikit-Learn classification models, improving F1 scores by 10–15% via feature engineering and hyperparameter optimization.",
      "Communicated findings through structured reports and presentations to cross-functional stakeholders.",
    ],
  },
  {
    role: "AWS Data Engineering Intern",
    org: "AICTE | AWS Academy",
    location: "Remote",
    period: "Sep 2023 - Nov 2023",
    points: [
      "Designed end-to-end AWS ETL pipelines for data ingestion, transformation, and storage on S3, improving data retrieval efficiency by ~20%.",
      "Worked with AWS S3 for scalable data storage and retrieval across structured datasets.",
      "Used AWS Glue for data transformation and cataloging in production-style workflows.",
      "Authored Python and Bash automation scripts to eliminate manual tasks; supported CI/CD pipeline deployment on cloud infrastructure.",
    ],
  },
];

export const certifications = [
  {
    name: "Front End & Web Development",
    issuer: "IBM",
    year: "2025",
    icon: "Award",
  },
  {
    name: "Introduction to Git and GitHub",
    issuer: "Google | Coursera",
    year: "2024",
    icon: "GitBranch",
  },
  {
    name: "AWS Data Engineering Virtual Internship",
    issuer: "AICTE | AWS Academy",
    year: "2023",
    icon: "Cloud",
  },
  {
    name: "Data Analytics & Visualization",
    issuer: "Accenture | Forage",
    year: "2024",
    icon: "Award",
  },
  {
    name: "Data Analytics with Python",
    issuer: "NPTEL",
    year: "2024",
    icon: "Award",
  },
  {
    name: "Data Analyst Certification",
    issuer: "Microsoft",
    year: "2024",
    icon: "Award",
  },
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Computer Science (Data Science)",
  school: "Malla Reddy University, Hyderabad",
  period: "2022 - 2026",
  detail: "GPA: 8.53 / 10.0",
};

export const githubStats = {
  username: "vickykarthik17",
  repos: 24,
  stars: 12,
  contributions: 847,
  languages: [
    { name: "Python", percent: 62 },
    { name: "Jupyter Notebook", percent: 22 },
    { name: "R", percent: 8 },
    { name: "Other", percent: 8 },
  ],
  topRepos: [
    { name: "Diwali-Sales-EDA", stars: 4, language: "Python", desc: "Retail EDA & Power BI dashboards" },
    { name: "Prodigy_DS_1", stars: 3, language: "Python", desc: "Data science internship project" },
    { name: "petconnect", stars: 3, language: "JavaScript", desc: "Full-stack pet adoption platform" },
    { name: "movie-recommender", stars: 2, language: "Python", desc: "ML-based recommendations" },
  ],
};

export const resumeSummary = {
  headline: "Python Developer & Data Analyst",
  bullets: [
    "B.Tech in Computer Science (Data Science) with Python, Java, SQL, and React experience",
    "Built full-stack candlestick charting platform processing 10,000+ OHLC data points at NAFA BARTER",
    "3 internships: Python development, data science (50k+ records), and AWS ETL pipelines",
    "Proficient in Power BI, Pandas, Scikit-Learn, Spring Boot, and AWS cloud deployments",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "dashboard", label: "Dashboard" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Sample chart data for analytics showcase
export const revenueData = [
  { month: "Jan", revenue: 42000, target: 40000 },
  { month: "Feb", revenue: 38500, target: 41000 },
  { month: "Mar", revenue: 45200, target: 42000 },
  { month: "Apr", revenue: 47800, target: 43000 },
  { month: "May", revenue: 52100, target: 45000 },
  { month: "Jun", revenue: 49500, target: 46000 },
  { month: "Jul", revenue: 55800, target: 47000 },
  { month: "Aug", revenue: 61200, target: 48000 },
  { month: "Sep", revenue: 58400, target: 50000 },
  { month: "Oct", revenue: 64100, target: 51000 },
  { month: "Nov", revenue: 67800, target: 52000 },
  { month: "Dec", revenue: 72500, target: 55000 },
];

export const segmentData = [
  { name: "Premium", value: 28, fill: "#06b6d4" },
  { name: "Regular", value: 42, fill: "#8b5cf6" },
  { name: "Budget", value: 18, fill: "#10b981" },
  { name: "New", value: 12, fill: "#f59e0b" },
];

export const forecastData = [
  { period: "Q1", actual: 128, forecast: 125 },
  { period: "Q2", actual: 145, forecast: 142 },
  { period: "Q3", actual: 162, forecast: 158 },
  { period: "Q4", actual: null, forecast: 178 },
  { period: "Q1+", actual: null, forecast: 192 },
  { period: "Q2+", actual: null, forecast: 208 },
];

export const dashboardKpis = [
  { label: "Total Revenue", value: "$642K", change: "+18.4%", positive: true },
  { label: "Active Customers", value: "12.4K", change: "+6.2%", positive: true },
  { label: "Conversion Rate", value: "3.8%", change: "+0.4%", positive: true },
  { label: "Avg. Order Value", value: "$84", change: "-1.2%", positive: false },
];
