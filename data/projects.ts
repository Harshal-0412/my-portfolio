
export const projects = [
  {
    title: "CSV Intelligence",
    subtitle: "AI-Powered CSV Chatbot",
    description:
      "An interactive application that allows users to upload CSV datasets and ask questions in natural language. The application uses an LLM to generate SQL queries, executes them against a session-specific SQLite database, and displays the results.",
    category: "Generative AI",
    technologies: [
      "Python",
      "Streamlit",
      "FastAPI",
      "SQLite",
      "SQLAlchemy",
      "LLM",
      "Pandas",
    ],
    features: [
      "Upload and analyze CSV datasets.",
      "Convert natural-language questions into SQL queries.",
      "Execute generated SQL against a session-specific database.",
      "Display query results in a structured table.",
    ],
    github: "https://github.com/Harshal-0412/csv_chatbot",
    liveDemo: "",
    featured: true,
  },
  {
    title: "AI Data Analytics Dashboard",
    subtitle: "Automated Data Profiling & Visualization",
    description:
      "An AI-powered analytics dashboard that profiles uploaded datasets and uses Gemini API to recommend meaningful visualizations based on the dataset's structure and statistical characteristics.",
    category: "AI & Data Analytics",
    technologies: [
      "Python",
      "Streamlit",
      "FastAPI",
      "Pandas",
      "NumPy",
      "Plotly",
      "Gemini API",
    ],
    features: [
      "Upload and profile CSV datasets.",
      "Analyze missing values and statistical distributions.",
      "Generate AI-based visualization recommendations.",
      "Create interactive charts and heatmaps.",
    ],
    github: "",
    liveDemo: "",
    featured: true,
  },
  {
    title: "CPG Demand Forecast Explanation Generator",
    subtitle: "GenAI-Powered Demand Forecasting Assistant",
    description:
      "A GenAI-based application that explains demand forecasts by identifying contributing factors, confidence levels, and assumptions, while generating inventory and reorder recommendations.",
    category: "Generative AI",
    technologies: [
      "Python",
      "Streamlit",
      "Generative AI",
      "LLM API",
      "Pandas",
    ],
    features: [
      "Explain demand forecasts in natural language.",
      "Identify factors influencing demand.",
      "Generate stock and reorder recommendations.",
      "Consider seasonality, lead time, and inventory levels.",
      "Export forecast explanations as CSV.",
    ],
    github: "",
    liveDemo: "",
    featured: true,
  },
];
