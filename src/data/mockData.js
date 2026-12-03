export const companyInfo = {
  name: "KapeCraft Roasters",
  tagline: "Ethically Sourced Philippine Specialty Coffee, Roasted to Order.",
  founded: "2022",
  location: "Clark Freeport Zone & Makati, Philippines",
  mission:
    "We partner directly with smallholder farmers in Benguet, Bukidnon, and Mount Apo to bring traceable, single-origin specialty coffee straight to homes and offices.",
  services: [
    {
      id: 1,
      title: "Small-Batch Roasting",
      description:
        "Precision-roasted weekly in Loring smart roasters to highlight natural fruit, cacao, and floral tasting notes.",
      icon: "Flame",
    },
    {
      id: 2,
      title: "Flexible Subscriptions",
      description:
        "Never run out of fresh beans. Customize your grind size, roast profile, and delivery cadence with one click.",
      icon: "RefreshCw",
    },
    {
      id: 3,
      title: "Office & Cafe Wholesale",
      description:
        "Complete espresso bar setup, barista calibration training, and recurring bulk bean supply for startups and cafes.",
      icon: "Briefcase",
    },
  ],
};

export const products = [
  {
    id: "benguet-atuok",
    name: "Atok, Benguet Single Origin",
    category: "Single Origin",
    roast: "Light-Medium",
    price: 650,
    weight: "250g",
    notes: ["Sweet Mandarin", "Cane Sugar", "Roasted Almond"],
    altitude: "1,750 MASL",
    process: "Washed",
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
    description:
      "Grown in the misty highlands of Atok, Benguet. Clean acidity balanced with a sweet, nutty finish ideal for pour-over and filter brewing.",
  },
  {
    id: "apo-natural",
    name: "Mount Apo Honey Process",
    category: "Single Origin",
    roast: "Medium",
    price: 720,
    weight: "250g",
    notes: ["Ripe Jackfruit", "Dark Honey", "Cacao Nibs"],
    altitude: "1,600 MASL",
    process: "Red Honey",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    description:
      "Sun-dried on raised beds with mucilage intact, creating a syrupy body and vibrant tropical fruit sweetness.",
  },
  {
    id: "manila-espresso-blend",
    name: "Metro Sunrise Espresso Blend",
    category: "Espresso Blend",
    roast: "Medium-Dark",
    price: 580,
    weight: "250g",
    notes: ["Dark Chocolate", "Toasted Hazelnut", "Caramel"],
    altitude: "1,400 MASL",
    process: "Natural & Washed Blend",
    image:
      "https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=800&q=80",
    description:
      "Engineered for rich crema and bold sweetness that cuts effortlessly through steamed milk or oat milk.",
  },
  {
    id: "precision-dripper-kit",
    name: "Ceramic V60 Starter Kit",
    category: "Brew Gear",
    roast: "N/A",
    price: 1250,
    weight: "1 Set",
    notes: ["Ceramic Dripper", "Glass Server", "40 Paper Filters"],
    altitude: "N/A",
    process: "Hardware",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    description:
      "Everything you need to brew cafe-grade manual pour-over coffee at your desk or kitchen counter.",
  },
];

export const teamMembers = [
  {
    id: 1,
    name: "Marco Reyes",
    role: "Founder & Head Q-Grader",
    bio: "Certified Arabica Q-Grader with 9 years of experience working directly with Cordillera farming cooperatives.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Clarissa Mendoza",
    role: "Director of Roasting Operations",
    bio: "Industrial engineer turned specialty roaster, obsessed with roast curve consistency and sustainable packaging.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Daniel Lim",
    role: "B2B & Cafe Partnerships Lead",
    bio: "Helps startups, hotels, and independent cafes design profitable, high-volume espresso programs.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80",
  },
];