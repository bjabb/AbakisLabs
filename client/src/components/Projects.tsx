import { ProjectCard } from "./ProjectCard";

//todo: remove mock functionality
const mockProjects = [
  {
    title: "Predictive Analytics Engine",
    description: "Machine learning model for forecasting business metrics using time series analysis and ensemble methods.",
    technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn"],
    status: "coming-soon" as const,
    category: "ml" as const,
  },
  {
    title: "NLP Sentiment Analyzer",
    description: "Natural language processing system for analyzing sentiment in customer feedback and social media data.",
    technologies: ["PyTorch", "Transformers", "BERT", "spaCy"],
    status: "coming-soon" as const,
    category: "ai" as const,
  },
  {
    title: "Data Visualization Dashboard",
    description: "Interactive dashboard for exploring complex datasets with advanced visualization techniques.",
    technologies: ["Python", "Plotly", "Dash", "PostgreSQL"],
    status: "coming-soon" as const,
    category: "data" as const,
  },
  {
    title: "Computer Vision Pipeline",
    description: "End-to-end computer vision solution for object detection and image classification tasks.",
    technologies: ["PyTorch", "OpenCV", "YOLO", "ResNet"],
    status: "coming-soon" as const,
    category: "ai" as const,
  },
  {
    title: "Recommendation System",
    description: "Collaborative filtering-based recommendation engine for personalized content delivery.",
    technologies: ["Python", "Surprise", "NumPy", "Redis"],
    status: "coming-soon" as const,
    category: "ml" as const,
  },
  {
    title: "ETL Data Pipeline",
    description: "Scalable data pipeline for extracting, transforming, and loading data from multiple sources.",
    technologies: ["Apache Airflow", "Python", "AWS", "Docker"],
    status: "coming-soon" as const,
    category: "data" as const,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl">
            A showcase of data science and AI projects demonstrating expertise in machine learning, 
            data analysis, and artificial intelligence solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProjects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
