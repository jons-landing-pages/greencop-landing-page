export interface TeamMember {
  name: string;
  role: string;
  linkedin: string;
  initials: string;
  category: "leadership" | "advisor" | "specialist";
  gradientFrom: string;
  gradientTo: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Teo Teng Seng",
    role: "Chairman",
    linkedin: "https://www.linkedin.com/in/ts-teo-1415752/",
    initials: "TS",
    category: "leadership",
    gradientFrom: "#16A34A",
    gradientTo: "#0891B2",
  },
  {
    name: "Dr. Hanson Lee",
    role: "Co-Founder | CEO",
    linkedin: "https://www.linkedin.com/in/song-han-lee-hanson/",
    initials: "HL",
    category: "leadership",
    gradientFrom: "#0891B2",
    gradientTo: "#16A34A",
  },
  {
    name: "Low Wang Chang",
    role: "Co-Founder | COO",
    linkedin: "https://www.linkedin.com/in/lowwangchang/",
    initials: "LW",
    category: "leadership",
    gradientFrom: "#16A34A",
    gradientTo: "#065F46",
  },
  {
    name: "Sng Yee Ching",
    role: "Co-Founder | Chief of Staff",
    linkedin: "https://www.linkedin.com/in/yeechingsng67/",
    initials: "SY",
    category: "leadership",
    gradientFrom: "#065F46",
    gradientTo: "#0891B2",
  },
  {
    name: "Kent Lee",
    role: "Senior Advisor",
    linkedin: "https://www.linkedin.com/in/kent-lee-yc/",
    initials: "KL",
    category: "advisor",
    gradientFrom: "#0891B2",
    gradientTo: "#0E7490",
  },
  {
    name: "Bernard Liew",
    role: "Senior Advisor",
    linkedin: "https://www.linkedin.com/in/bernard-liew-76aa671/",
    initials: "BL",
    category: "advisor",
    gradientFrom: "#16A34A",
    gradientTo: "#0891B2",
  },
  {
    name: "Desmond Chong",
    role: "Fuel Advisor",
    linkedin: "https://www.linkedin.com/in/desmondgregorychong",
    initials: "DC",
    category: "advisor",
    gradientFrom: "#0E7490",
    gradientTo: "#16A34A",
  },
  {
    name: "Liang Jiaqi",
    role: "Principal Scientist",
    linkedin: "https://www.linkedin.com/in/liangjiaqi/",
    initials: "LJ",
    category: "specialist",
    gradientFrom: "#16A34A",
    gradientTo: "#065F46",
  },
  {
    name: "Howe Weng Kiong",
    role: "NUS Portfolio Manager",
    linkedin: "https://www.linkedin.com/in/weng-khiong-howe-096219219/",
    initials: "HW",
    category: "specialist",
    gradientFrom: "#0891B2",
    gradientTo: "#16A34A",
  },
  {
    name: "David Sher",
    role: "Venture Manager",
    linkedin: "https://www.linkedin.com/in/david-sher-172b957/",
    initials: "DS",
    category: "specialist",
    gradientFrom: "#065F46",
    gradientTo: "#0891B2",
  },
];
