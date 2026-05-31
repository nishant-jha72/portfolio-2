export interface PersonalInfo {
  name: string;
  title: string[];
  email: string;
  phone: string;
  phoneDisplay: string;
  github: string;
  leetcode: string;
  linkedin: string;
  location: string;
  summary: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: "current" | "past";
  color: string;
  skills: string[];
  points: string[];
}

export interface Project {
  name: string;
  subtitle: string;
  stack: string[];
  status: "live" | "in-progress";
  liveUrl: string | null;
  githubUrl: string;
  color: string;
  description: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  score: string;
  courses: string[];
}

export interface Achievement {
  icon: string;
  title: string;
  desc: string;
}

export type GlowColor = "cyan" | "purple" | "orange";

export type ButtonVariant = "filled" | "ghost";

export type ButtonColor = "cyan" | "purple";

export type TimelineSide = "left" | "right";
