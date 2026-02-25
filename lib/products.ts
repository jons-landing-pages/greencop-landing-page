export interface Product {
  num: string;
  title: string;
  description: string;
  accentColor: string;
}

export const products: Product[] = [
  {
    num: "01",
    title: "Biofuels",
    description:
      "Sustainable drop-in biofuels for maritime, aviation, and transportation — compatible with existing infrastructure.",
    accentColor: "#16A34A",
  },
  {
    num: "02",
    title: "Lignin",
    description:
      "Valuable soluble lignin co-product extracted during our patented pretreatment process.",
    accentColor: "#0891B2",
  },
  {
    num: "03",
    title: "Green Chemicals",
    description:
      "Bio-butanol and other green chemical derivatives for industrial applications.",
    accentColor: "#16A34A",
  },
  {
    num: "04",
    title: "Fertilisers",
    description:
      "Organic fertiliser produced from process residuals, completing the circular economy loop.",
    accentColor: "#0891B2",
  },
  {
    num: "05",
    title: "Wastewater Solutions",
    description:
      "Industrial wastewater treatment technology for cleaner discharge and resource recovery.",
    accentColor: "#16A34A",
  },
];
