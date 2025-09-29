import { ProjectCard as ProjectCardComponent } from "../ProjectCard";

export default function ProjectCard() {
  return (
    <div className="p-8 max-w-sm">
      <ProjectCardComponent
        title="ML Classification Model"
        description="Advanced machine learning model for multi-class classification with high accuracy."
        technologies={["Python", "TensorFlow", "Scikit-learn"]}
        status="in-progress"
        category="ml"
      />
    </div>
  );
}
