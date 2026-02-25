export interface TeamMember {
  name: string;
  role: string;
  bio: string;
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
    bio: "Seasoned industry leader with decades of experience in energy and maritime sectors.",
    linkedin: "https://www.linkedin.com/in/ts-teo-1415752/",
    initials: "TS",
    category: "leadership",
    gradientFrom: "#16A34A",
    gradientTo: "#0891B2",
  },
  {
    name: "Dr. Hanson Lee",
    role: "Co-Founder | CEO",
    bio: "PhD researcher turned entrepreneur, driving Green COP's vision for sustainable biofuels.",
    linkedin: "https://www.linkedin.com/in/song-han-lee-hanson/",
    initials: "HL",
    category: "leadership",
    gradientFrom: "#0891B2",
    gradientTo: "#16A34A",
  },
  {
    name: "Low Wang Chang",
    role: "Co-Founder | COO",
    bio: "Operations specialist scaling Green COP from lab innovation to commercial production.",
    linkedin: "https://www.linkedin.com/in/lowwangchang/",
    initials: "LW",
    category: "leadership",
    gradientFrom: "#16A34A",
    gradientTo: "#065F46",
  },
  {
    name: "Sng Yee Ching",
    role: "Co-Founder | Chief of Staff",
    bio: "Strategic operations leader ensuring alignment across Green COP's growing team.",
    linkedin: "https://www.linkedin.com/in/yeechingsng67/",
    initials: "SY",
    category: "leadership",
    gradientFrom: "#065F46",
    gradientTo: "#0891B2",
  },
  {
    name: "Kent Lee",
    role: "Senior Advisor",
    bio: "Industry veteran providing strategic guidance on business development and partnerships.",
    linkedin: "https://www.linkedin.com/in/kent-lee-yc/",
    initials: "KL",
    category: "advisor",
    gradientFrom: "#0891B2",
    gradientTo: "#0E7490",
  },
  {
    name: "Bernard Liew",
    role: "Senior Advisor",
    bio: "Experienced advisor contributing deep industry knowledge and network connections.",
    linkedin: "https://www.linkedin.com/in/bernard-liew-76aa671/",
    initials: "BL",
    category: "advisor",
    gradientFrom: "#16A34A",
    gradientTo: "#0891B2",
  },
  {
    name: "Desmond Chong",
    role: "Fuel Advisor",
    bio: "Maritime fuel specialist advising on biofuel adoption across shipping fleets.",
    linkedin: "https://www.linkedin.com/in/desmondgregorychong",
    initials: "DC",
    category: "advisor",
    gradientFrom: "#0E7490",
    gradientTo: "#16A34A",
  },
  {
    name: "Liang Jiaqi",
    role: "Principal Scientist",
    bio: "Lead researcher advancing Green COP's patented biofuel conversion technology.",
    linkedin: "https://www.linkedin.com/in/liangjiaqi/",
    initials: "LJ",
    category: "specialist",
    gradientFrom: "#16A34A",
    gradientTo: "#065F46",
  },
  {
    name: "Howe Weng Kiong",
    role: "NUS Portfolio Manager",
    bio: "Technology transfer expert bridging academic research and commercial application.",
    linkedin: "https://www.linkedin.com/in/weng-khiong-howe-096219219/",
    initials: "HW",
    category: "specialist",
    gradientFrom: "#0891B2",
    gradientTo: "#16A34A",
  },
  {
    name: "David Sher",
    role: "Venture Manager",
    bio: "Venture development professional driving Green COP's growth strategy.",
    linkedin: "https://www.linkedin.com/in/david-sher-172b957/",
    initials: "DS",
    category: "specialist",
    gradientFrom: "#065F46",
    gradientTo: "#0891B2",
  },
];
