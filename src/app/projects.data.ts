export interface Project {
  color: 'blue' | 'purple' | 'green' | 'orange' | 'cyan' | 'pink';
  title: string;
  description: string;
  technologies: string[];
  year?: string;
  demo?: string;
  github?: string;
}

// Tant qu'une liste est vide, sa section et son lien de navigation sont masqués.
export const PROJECTS: Project[] = [];
export const ACADEMIC_PROJECTS: Project[] = [];
