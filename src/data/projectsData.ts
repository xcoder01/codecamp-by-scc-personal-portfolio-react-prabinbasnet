export type Project = {
  title: string;
  description: string;
  link: string;
  tags: string[];
};

export const defaultProjects: Project[] = [
  {
    title: "Ninja infosys",
    description: "Turning Intent into Infrastructure",
    link: "https://ninjainfosys.com/",
    tags: ["React", "UI", "UX"],
  },
  {
    title: "Eshasan",
    description: "Transform Governance.Empower Institutions.",
    link: "https://eshasan.com/",
    tags: ["UI", "UX", "React"],
  },
  {
    title: "Digital Palika",
    description: "Technology-enabled, Technology-friendly Digital Palika",
    link: "https://digitalpalika.com/",
    tags: ["Design", "UI"],
  },
];

export const projectsData: Project[] = [
  ...defaultProjects,
];
