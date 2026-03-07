export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  link?: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
