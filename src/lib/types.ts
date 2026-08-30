export interface Social {
  platform: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  title: string;
  bio: string;
  photo: string;
  location: string;
  email: string;
  phone: string;
  socials: Social[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  link: string;
  repo: string;
  featured: boolean;
  category: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: string;
  icon: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  image: string;
  file?: string;
  link?: string;
  category: 'competition' | 'certification';
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  achievements: Achievement[];
}
