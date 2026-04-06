import fs from "fs";
import path from "path";
import type { Project, ProjectSummary } from "@/types";

const DATA_DIR = path.join(process.cwd(), "src/data/projects");

export function getAllProjects(): ProjectSummary[] {
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json"));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(DATA_DIR, file), "utf-8");
    const project: Project = JSON.parse(raw);
    return {
      id: project.id,
      name: project.name,
      client: project.client,
      status: project.status,
      contentCount: project.content.length,
      updated: project.updated ?? project.created,
      brand: project.brand,
    };
  });
}

export function getProject(id: string): Project | null {
  const filePath = path.join(DATA_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Project;
}

export function getProjectsByPlatform(project: Project) {
  const map: Record<string, typeof project.content> = {};
  for (const item of project.content) {
    if (!map[item.platform]) map[item.platform] = [];
    map[item.platform].push(item);
  }
  return map;
}
