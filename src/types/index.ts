export interface Project {
    id: number;
    title: string;
    shortDescription: string;
    responsibilities: string;
    role: string;
    timeline: string;
    contributor: string;
    image: string;
    techStack: string[];
    sourceUrl?: string;
    sourceLabel?: string;
    accessUrl?: string;
    accessLabel?: string;
    downloadUrl?: string;
    downloadLabel?: string;
    gallery?: string[];
}

export interface WorkExperience {
    title: string;
    company: string;
    period: string;
}

export interface OrganizationExperience {
    title: string;
    organization: string;
    period: string;
}

export interface Education {
    title: string;
    subtitle: string;
    year: string;
}

export interface NavLink {
    name: string;
    href: string;
}
