import imageDetails from "@/data/project-images.json";
import covers from "@/data/project-covers.json";
import type { Project } from "@/data/portfolio";

function originalImage(project: Project, preview = false): string {
  const source = preview
    ? `/projects/previews/${project.id}.webp`
    : project.fullPageImage || project.image;
  const details = imageDetails[project.id as keyof typeof imageDetails];
  const version = details && "version" in details ? details.version : undefined;
  return version ? `${source}?v=${version}` : source;
}

export function getProjectImage(project: Project, preview = false): string {
  const cover = covers[project.id as keyof typeof covers];
  if (!cover) return originalImage(project, preview);
  return `/projects/covers/${project.id}${preview ? "-sm" : ""}.webp?v=${cover.version}`;
}

export function getProjectGallery(project: Project): string[] {
  const gallery = project.gallery ?? [];
  const cover = covers[project.id as keyof typeof covers];
  return cover?.includeOriginal ? [originalImage(project), ...gallery] : gallery;
}

export function getProjectDimensions(project: Project) {
  if (Object.hasOwn(covers, project.id)) return { width: 1600, height: 1100 };
  return imageDetails[project.id as keyof typeof imageDetails] ?? { width: 1200, height: 3600 };
}
