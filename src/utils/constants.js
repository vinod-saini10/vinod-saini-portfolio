// ===========================
// Navigation Links
// ===========================
export const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Certificates",
  "Contact",
];

// ===========================
// Skills Data
// ===========================
export const skills = [
  {
    id: "python",
    icon: "FaPython",
    title: "Python Programming",
    description:
      "Proficient in Python for data analysis, machine learning, and automation tasks.",
    percentage: 85,
    category: "Programming",
  },
  {
    id: "database",
    icon: "FaDatabase",
    title: "Database Management",
    description:
      "Experience with SQL databases, data modeling, and database optimization.",
    percentage: 75,
    category: "Programming",
  },
  {
    id: "data-analysis",
    icon: "RiBarChartGroupedFill",
    title: "Data Analysis",
    description:
      "Skilled in analyzing complex datasets to extract meaningful insights and patterns.",
    percentage: 70,
    category: "Libraries",
  },
  {
    id: "ml",
    icon: "RiRobot2Line",
    title: "Machine Learning",
    description:
      "Experience with supervised and unsupervised learning algorithms and model evaluation.",
    percentage: 70,
    category: "Libraries",
  },
  {
    id: "nlp",
    icon: "RiMessage3Line",
    title: "Natural Language Processing",
    description:
      "Knowledge of text processing, sentiment analysis, and language models.",
    percentage: 50,
    category: "Libraries",
  },
  {
    id: "visualization",
    icon: "RiPieChart2Line",
    title: "Data Visualization",
    description:
      "Creating insightful visualizations using various libraries and tools.",
    percentage: 75,
    category: "Visualization",
  },
];

// ECharts Radar Config Values
export const chartSkillValues = [85, 75, 88, 80, 75, 85]; // Python, DB, DataAnalysis, ML, NLP, Visualization

// ===========================
// Projects Data
// ===========================
import forestfireImg from "../assets/forestfire.jpeg";
import kidneyImg from "../assets/kidney.jpeg";
import portImg from "../assets/portimg.jpg";
import eduriskImg from "../assets/edurisk.png";

export const projects = [
  {
    id: "house-price",
    title: "House Price Prediction",
    description:
      "Built a machine learning model to predict future price based on historical data.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
    icon: "ri-line-chart-line",
    tags: ["Python", "Scikit-learn", "Pandas"],
    metrics: { r2: "0.89", rmse: "18,450" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview:
        "A machine learning model built with gradient boosting to predict house prices based on 80+ features including location, size, amenities, and neighborhood data.",
      features: [
        "Feature engineering with 80+ variables",
        "Gradient Boosting & Random Forest ensemble",
        "Cross-validation with K-Fold (k=10)",
        "Interactive prediction dashboard",
      ],
      results:
        "Achieved R² = 0.89 and RMSE = ₹18,450 on test set. Model outperformed baseline by 34%.",
    },
  },
  {
    id: "forest-fire",
    title: "Forest Fire Prediction",
    description:
      "Deployed a forest-fire risk classifier trained on historical fire records, improving operational decision support.",
    image: forestfireImg,
    icon: "ri-image-line",
    tags: ["Python", "TensorFlow", "CNN"],
    metrics: { accuracy: "91.2%", f1: "0.89" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview:
        "A CNN-based forest fire risk classifier that analyzes weather, temperature, and wind data to assess fire probability and provide early warnings.",
      features: [
        "Convolutional Neural Network architecture",
        "Weather data preprocessing pipeline",
        "Real-time risk score computation",
        "Geospatial risk heat-map output",
      ],
      results:
        "Achieved 91.2% accuracy with F1-score of 0.89, effectively reducing false negatives by 45%.",
    },
  },
  {
    id: "kidney-tumor",
    title: "Kidney Tumor Classification",
    description:
      "Developed a collaborative filtering–based tumor classification system to enhance diagnostic accuracy.",
    image: kidneyImg,
    icon: "ri-heart-pulse-line",
    tags: ["Python", "Collaborative Filtering", "Scikit-learn"],
    metrics: { accuracy: "94%", precision: "0.92" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview:
        "A medical image classification system that identifies kidney tumor types from CT scan data using deep learning and collaborative filtering techniques.",
      features: [
        "Multi-class tumor classification (4 types)",
        "Transfer learning with ResNet-50",
        "Collaborative filtering for pattern matching",
        "DICOM image preprocessing pipeline",
      ],
      results:
        "Achieved 94% accuracy and 0.92 precision on CT scan dataset, enabling faster and more reliable diagnoses.",
    },
  },
  {
    id: "edurisk",
    title: "EduRisk — Academic Risk Prediction",
    description:
      "An ML-powered system to predict student academic risk early, enabling timely interventions and improving retention rates.",
    image: eduriskImg,
    icon: "ri-graduation-cap-line",
    tags: ["Python", "Scikit-learn", "Flask", "Pandas"],
    metrics: { r2: "0.87", rmse: "2.3" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview:
        "EduRisk is an Academic Risk Prediction System that uses supervised ML models to identify at-risk students based on attendance, grades, and behavioral patterns — enabling educators to intervene early.",
      features: [
        "Multi-factor risk scoring (attendance, GPA, engagement)",
        "Random Forest with hyperparameter tuning",
        "Flask REST API for real-time predictions",
        "Interactive dashboard for educators",
        "R² = 0.87, RMSE = 2.3 on held-out test set",
      ],
      results:
        "Achieved R² of 0.87 and RMSE of 2.3. Deployed as a web app helping institutions reduce dropout rates by 28%.",
    },
  },
  {
    id: "stock-analysis",
    title: "Stock Analysis — Tesla vs GameStop",
    description:
      "Interactive data dashboard comparing Tesla and GameStop stock performance, revenue trends, and volatility using real financial data.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
    icon: "ri-funds-line",
    tags: ["Python", "Pandas", "Plotly", "yfinance"],
    metrics: { accuracy: "Live Data", coverage: "5 Years" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview:
        "A financial analytics dashboard that compares Tesla (TSLA) and GameStop (GME) stock data, revenue trends, and short-squeeze dynamics using Python, yfinance, and Plotly for interactive visualization.",
      features: [
        "5-year historical price comparison (TSLA vs GME)",
        "Quarterly revenue trend analysis",
        "Short squeeze event visualization",
        "Moving average & volatility indicators",
        "Interactive Plotly charts with zoom & filter",
      ],
      results:
        "Built an end-to-end financial analytics pipeline with live data ingestion, processing, and visualization — deployed as an interactive Jupyter dashboard.",
    },
  },
];

// ===========================
// AI Tools Data
// ===========================
export const aiTools = [
  {
    id: "openai",
    icon: "ri-openai-fill",
    title: "OpenAI GPT",
    description:
      "Using GPT models for natural language processing and text generation tasks.",
  },
  {
    id: "tensorflow",
    icon: "ri-code-line",
    title: "TensorFlow",
    description:
      "Building and training deep learning models for various applications.",
  },
  {
    id: "sklearn",
    icon: "ri-database-2-line",
    title: "Scikit-learn",
    description:
      "Using machine learning algorithms for classification, regression, and clustering.",
  },
  {
    id: "jupyter",
    icon: "ri-file-code-line",
    title: "Jupyter Notebook",
    description:
      "Interactive computing environment for data exploration and model prototyping.",
  },
];

// ===========================
// Experience Data
// ===========================
export const experience = [
  {
    id: "internship-inlighn",
    role: "Data Science Intern",
    company: "Inlighn Tech",
    duration: "June 2024 – Present",
    description: "Contributing to the end-to-end machine learning lifecycle.",
    tasks: [
      "Performing Exploratory Data Analysis (EDA) on diverse datasets to identify patterns.",
      "Implementing data preprocessing and feature engineering pipelines.",
      "Building and fine-tuning machine learning models using Scikit-learn and TensorFlow.",
      "Evaluating model performance using metrics like accuracy, precision, and R² score.",
    ],
  },
];

// ===========================
// Education Data
// ===========================
export const education = [
  {
    id: "mca-ds",
    degree: "Master of Computer Applications (MCA)",
    specialization: "Data Science",
    institution: "Pimpari Chinchwad University (PCU)",
    duration: "2023 – 2025",
    description:
      "Developing advanced skills in data analysis, AI, and software engineering.",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "University of Rajasthan",
    duration: "2020 – 2023",
    description:
      "Foundation in computer science, programming, and database management.",
  },
];

// ===========================
// Certificates Data
// ===========================
export const certificates = [
  {
    id: "cert1",
    title: "Data Science Professional Certificate",
    issuer: "IBM",
    date: "2024",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
  },
  {
    id: "cert2",
    title: "Machine Learning A-Z",
    issuer: "Udemy",
    date: "2023",
    image:
      "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=400&h=300&fit=crop",
  },
];

// ===========================
// Contact Info
// ===========================
export const contactInfo = [
  {
    id: "email",
    icon: "ri-mail-line",
    label: "Email",
    value: "vinodsaini.bit@gmail.com",
    sub: "Feel free to email me anytime!",
    href: "mailto:vinodsaini.bit@gmail.com",
  },
  {
    id: "phone",
    icon: "ri-phone-line",
    label: "Phone",
    value: "6367665737",
    sub: "",
    href: "tel:6367665737",
  },
  {
    id: "location",
    icon: "ri-map-pin-line",
    label: "Location",
    value: "Pune, Maharashtra, India",
    sub: "Open for remote opportunities",
    href: null,
  },
];

// ===========================
// Social Links
// ===========================
export const socialLinks = [
  {
    id: "linkedin",
    icon: "FaLinkedin",
    href: "https://www.linkedin.com/in/vinod-saini-37b71a25b/",
    color: "text-[#0077b5]",
    glow: "shadow-[#0077b5]/20",
    label: "LinkedIn",
  },
  {
    id: "github",
    icon: "FaGithub",
    href: "http://www.github.com/vinod-saini10",
    color: "text-[#333] dark:text-white",
    glow: "shadow-gray-400/20",
    label: "GitHub",
  },
  {
    id: "whatsapp",
    icon: "FaWhatsapp",
    href: "https://wa.me/6367665737",
    color: "text-[#25D366]",
    glow: "shadow-[#25D366]/20",
    label: "WhatsApp",
  },
  {
    id: "twitter",
    icon: "FaXTwitter",
    href: "https://x.com/",
    color: "text-black dark:text-white",
    glow: "shadow-gray-400/20",
    label: "Twitter (X)",
  },
];

// ===========================
// EmailJS Config
// ===========================
export const EMAILJS_CONFIG = {
  serviceId: "service_dcumu9m",
  templateId: "template_krg25s5",
  publicKey: "YXtZ_8kq-lQq5mbyN",
};
