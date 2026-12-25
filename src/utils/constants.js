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
    category: "Data Science",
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
    category: "AI / ML",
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
    category: "AI / ML",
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
    category: "ML Engineering",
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
    id: "cifar10",
    category: "AI / ML",
    title: "CIFAR-10 Image Classification",
    description: "End-to-end CNN image classifier for 10 classes, with augmentation, validation-based checkpointing and a Gradio prediction app.",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop",
    icon: "ri-image-line",
    tags: ["PyTorch", "CNN", "Gradio"],
    metrics: { classes: "10", images: "60,000" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview: "A PyTorch CNN trained on CIFAR-10 with data augmentation, stratified train/validation/test splits and best-checkpoint saving by validation accuracy.",
      features: ["45,000 train / 5,000 validation / 10,000 test split", "Three convolutional blocks with BatchNorm and Dropout", "Confusion matrix and precision, recall, F1 evaluation", "Gradio app with class confidence chart"],
      results: "Complete workflow from data preparation and training to evaluated inference in a web interface.",
    },
  },
  {
    id: "imdb-bert",
    category: "AI / ML",
    title: "IMDb Sentiment Analysis using BERT",
    description: "Fine-tuned BERT classifier that predicts positive or negative sentiment from IMDb movie reviews through a Streamlit app.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop",
    icon: "ri-chat-smile-line",
    tags: ["BERT", "PyTorch", "Hugging Face", "Streamlit"],
    metrics: { model: "BERT", labels: "2" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview: "A bert-base-uncased sequence classification model for binary IMDb sentiment, using local model artifacts and GPU/CPU inference.",
      features: ["256-token BERT tokenization", "Positive/Negative prediction with confidence", "Evaluation support on IMDb test data", "Streamlit review-analysis interface"],
      results: "Modular data loading, preprocessing, prediction and evaluation code with an interactive demo.",
    },
  },
  {
    id: "vizwiz-captioning",
    category: "AI / ML",
    title: "VizWiz Image Captioning — ViT + Transformer",
    description: "Image-captioning baseline combining a pretrained ViT-B/16 encoder with an autoregressive Transformer decoder and Streamlit demo.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=400&fit=crop",
    icon: "ri-camera-line",
    tags: ["ViT", "Transformer", "PyTorch", "Streamlit"],
    metrics: { decoding: "3 strategies", split: "80/10/10" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview: "A modular captioning scaffold with dataset validation, mixed-precision training, early stopping and best-checkpoint selection.",
      features: ["Pretrained ViT-B/16 visual encoder", "Greedy, beam-search and nucleus decoding", "Image-level split to prevent caption leakage", "BLEU-1 to BLEU-4 evaluation"],
      results: "A reproducible academic baseline with training, inference, evaluation and demo workflows.",
    },
  },
  {
    id: "facemask-ai-studio",
    category: "AI / ML",
    title: "FaceMask AI Studio — MobileNetV2 vs YOLO",
    description: "Streamlit app comparing MobileNetV2 classification and YOLO detection for with-mask, without-mask and incorrect-mask classes.",
    image: "https://images.unsplash.com/photo-1586942593568-29361efcd571?w=600&h=400&fit=crop",
    icon: "ri-shield-check-line",
    tags: ["MobileNetV2", "YOLO", "OpenCV", "Streamlit"],
    metrics: { classes: "3", pipelines: "2" },
    githubUrl: "https://github.com/vinod-saini10?tab=repositories",
    liveUrl: "#",
    modalContent: {
      overview: "Two face-mask pipelines in one comparison app: Haar Cascade plus MobileNetV2, and YOLO detection with boxes, classes and confidence.",
      features: ["Image upload and webcam snapshot", "Run either model or both", "Runtime display and CSV export", "Held-out evaluation plan using F1, mAP and latency"],
      results: "A fair model-comparison workflow that does not treat confidence as accuracy.",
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
    id: "internship-sure-trust",
    role: "Artificial Intelligence & Machine Learning Intern",
    company: "SURE Trust – AICTE",
    duration: "October 2026 – Present",
    description: "Six-month internship working on industry-relevant AI and machine learning projects.",
    tasks: [
      "Working on industry-relevant AI/ML projects under an assigned mentor.",
      "Completing assigned tasks within deadlines and attending weekly team meetings.",
      "Preparing the final project report and making the project deployable.",
    ],
  },
  {
    id: "internship-darshan-production",
    role: "Frontend Developer Intern",
    company: "Darshan Production | On-Site",
    duration: "March 2026 – May 2026",
    description: "Developed web applications using React and JavaScript.",
    tasks: [
      "Collaborated with backend teams to integrate APIs and support reliable data flow across application components.",
      "Worked with dynamic data handling and API-driven application workflows.",
    ],
  },
  {
    id: "internship-inlighn",
    role: "Data Science Intern",
    company: "Inlighn Tech",
    duration: "June 2025 – July 2025",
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
    id: "udemy-complete-ds-ml-dl-nlp",
    title: "Complete Data Science, Machine Learning, DL, NLP Bootcamp",
    issuer: "Udemy · Krish Naik, KRISHAI Technologies Private Limited",
    date: "",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
    url: "https://ude.my/UC-6b3f3454-7921-40a3-be6c-650b676ddeae",
  },
  {
    id: "generative-ai-automation",
    title: "Generative AI Automation Specialization",
    issuer: "Vanderbilt University · Coursera",
    date: "30 Jul 2025",
    image: `${import.meta.env.BASE_URL}certificates/generative-ai-automation.jpg`,
    url: "https://coursera.org/verify/specialization/OJE0EU2QUMNA",
  },
  {
    id: "machine-learning-in-python",
    title: "Machine Learning in Python: Analyze & Apply",
    issuer: "EDUCBA · Coursera",
    date: "1 Apr 2026",
    image: `${import.meta.env.BASE_URL}certificates/ml-in-python.jpg`,
    url: "https://coursera.org/verify/APMC0PF2CJMZ",
  },
  {
    id: "fuel-future-skills-ai",
    title: "Future Skills Training in Artificial Intelligence, Aptitude and Personality Development",
    issuer: "FUEL · Supported by AU Small Finance Bank",
    date: "",
    image: `${import.meta.env.BASE_URL}certificates/fuel-ai-training.jpg`,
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
];

// ===========================
// EmailJS Config
// ===========================
export const EMAILJS_CONFIG = {
  serviceId: "service_dcumu9m",
  templateId: "template_krg25s5",
  publicKey: "YXtZ_8kq-lQq5mbyN",
};
