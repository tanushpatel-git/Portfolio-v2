import { Navigate, useParams, useSearchParams } from "react-router-dom";
import ProjectDetail from "@/component/ProjectDetail";
import { projectImages } from "@/component/projectData";

export default function ProjectPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const project = projectImages.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  const imageQuery = searchParams.get("image");
  const requestedImageIndex = Number.parseInt(imageQuery ?? "0", 10);
  const initialImageIndex = Number.isInteger(requestedImageIndex)
    && requestedImageIndex >= 0
    && requestedImageIndex <= project.relatedImages.length
    ? requestedImageIndex
    : 0;

  return (
    <ProjectDetail
      key={`${project.slug}:${initialImageIndex}`}
      project={project}
      initialImageIndex={initialImageIndex}
    />
  );
}
