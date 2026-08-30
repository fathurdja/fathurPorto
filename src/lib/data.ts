import { promises as fs } from 'fs';
import path from 'path';
import type { PortfolioData, Project, Skill, Experience, Profile, Achievement } from './types';

const DATA_FILE = path.join(process.cwd(), 'data', 'portfolio.json');

export async function getPortfolioData(): Promise<PortfolioData> {
  const data = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(data);
}

export async function savePortfolioData(data: PortfolioData): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// Profile
export async function getProfile(): Promise<Profile> {
  const data = await getPortfolioData();
  return data.profile;
}

export async function updateProfile(profile: Profile): Promise<Profile> {
  const data = await getPortfolioData();
  data.profile = profile;
  await savePortfolioData(data);
  return profile;
}

// Projects
export async function getProjects(): Promise<Project[]> {
  const data = await getPortfolioData();
  return data.projects;
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const data = await getPortfolioData();
  return data.projects.find(p => p.id === id);
}

export async function createProject(project: Project): Promise<Project> {
  const data = await getPortfolioData();
  project.id = `proj-${Date.now()}`;
  data.projects.push(project);
  await savePortfolioData(data);
  return project;
}

export async function updateProject(id: string, updated: Partial<Project>): Promise<Project | null> {
  const data = await getPortfolioData();
  const index = data.projects.findIndex(p => p.id === id);
  if (index === -1) return null;
  data.projects[index] = { ...data.projects[index], ...updated };
  await savePortfolioData(data);
  return data.projects[index];
}

export async function deleteProject(id: string): Promise<boolean> {
  const data = await getPortfolioData();
  const initialLength = data.projects.length;
  data.projects = data.projects.filter(p => p.id !== id);
  if (data.projects.length === initialLength) return false;
  await savePortfolioData(data);
  return true;
}

// Skills
export async function getSkills(): Promise<Skill[]> {
  const data = await getPortfolioData();
  return data.skills;
}

export async function createSkill(skill: Skill): Promise<Skill> {
  const data = await getPortfolioData();
  skill.id = `skill-${Date.now()}`;
  data.skills.push(skill);
  await savePortfolioData(data);
  return skill;
}

export async function updateSkill(id: string, updated: Partial<Skill>): Promise<Skill | null> {
  const data = await getPortfolioData();
  const index = data.skills.findIndex(s => s.id === id);
  if (index === -1) return null;
  data.skills[index] = { ...data.skills[index], ...updated };
  await savePortfolioData(data);
  return data.skills[index];
}

export async function deleteSkill(id: string): Promise<boolean> {
  const data = await getPortfolioData();
  const initialLength = data.skills.length;
  data.skills = data.skills.filter(s => s.id !== id);
  if (data.skills.length === initialLength) return false;
  await savePortfolioData(data);
  return true;
}

// Experience
export async function getExperience(): Promise<Experience[]> {
  const data = await getPortfolioData();
  return data.experience;
}

export async function createExperience(exp: Experience): Promise<Experience> {
  const data = await getPortfolioData();
  exp.id = `exp-${Date.now()}`;
  data.experience.push(exp);
  await savePortfolioData(data);
  return exp;
}

export async function updateExperience(id: string, updated: Partial<Experience>): Promise<Experience | null> {
  const data = await getPortfolioData();
  const index = data.experience.findIndex(e => e.id === id);
  if (index === -1) return null;
  data.experience[index] = { ...data.experience[index], ...updated };
  await savePortfolioData(data);
  return data.experience[index];
}

export async function deleteExperience(id: string): Promise<boolean> {
  const data = await getPortfolioData();
  const initialLength = data.experience.length;
  data.experience = data.experience.filter(e => e.id !== id);
  if (data.experience.length === initialLength) return false;
  await savePortfolioData(data);
  return true;
}

// Achievements
export async function getAchievements(): Promise<Achievement[]> {
  const data = await getPortfolioData();
  return data.achievements || [];
}

export async function createAchievement(achievement: Achievement): Promise<Achievement> {
  const data = await getPortfolioData();
  achievement.id = `ach-${Date.now()}`;
  if (!data.achievements) data.achievements = [];
  data.achievements.push(achievement);
  await savePortfolioData(data);
  return achievement;
}

export async function updateAchievement(id: string, updated: Partial<Achievement>): Promise<Achievement | null> {
  const data = await getPortfolioData();
  if (!data.achievements) data.achievements = [];
  const index = data.achievements.findIndex(a => a.id === id);
  if (index === -1) return null;
  data.achievements[index] = { ...data.achievements[index], ...updated };
  await savePortfolioData(data);
  return data.achievements[index];
}

export async function deleteAchievement(id: string): Promise<boolean> {
  const data = await getPortfolioData();
  if (!data.achievements) return false;
  const initialLength = data.achievements.length;
  data.achievements = data.achievements.filter(a => a.id !== id);
  if (data.achievements.length === initialLength) return false;
  await savePortfolioData(data);
  return true;
}
