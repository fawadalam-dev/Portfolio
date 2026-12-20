import { projects } from "../data/projects.js";

export function getProjects(_req, res) {
  res.json({ projects });
}
