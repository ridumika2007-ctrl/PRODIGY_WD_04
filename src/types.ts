export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'Frontend' | 'Backend' | 'Fullstack' | 'Other';
  technologies: string[];
  githubLink: string;
  liveLink: string;
  featured: boolean;
  imageAlt?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 percentage
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Platforms';
  iconName: string;
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface EducationTimelineEvent {
  id: string;
  title: string;
  institution: string;
  duration: string;
  type: 'school' | 'college' | 'course';
  description: string;
  courses?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  review: string;
  rating: number;
}

export interface AchievementStat {
  label: string;
  value: number;
  suffix: string;
  description: string;
  iconName: string;
}
