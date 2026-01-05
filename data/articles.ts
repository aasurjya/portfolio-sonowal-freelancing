export interface Article {
  slug: string;
  title: string;
  topic: string;
  year: number;
  excerpt: string;
  content: string;
}

export const articles: Article[] = [
  {
    slug: "why-borders-still-matter",
    title: "Why Borders Still Matter in a Globalized World",
    topic: "Geopolitics",
    year: 2025,
    excerpt:
      "Despite economic integration and digital globalization, borders continue to shape power, identity, and conflict.",
    content: `
      <p>In an era often characterized by fluid capital, digital nomadism, and the supposed erosion of the nation-state, the physical border remains a stubborn, defining feature of the international order. Far from disappearing, borders are being reinforced, militarized, and digitized.</p>
      
      <p>The paradox of globalization is that as information travels more freely, the movement of people is increasingly scrutinized. We see this in the fortification of "Fortress Europe," the sophisticated surveillance apparatus of digital borders, and the resurgence of territorial disputes in regions previously thought to be settled.</p>
      
      <p>For the foreign policy analyst, understanding the border is no longer just about geography; it is about understanding the intersection of technology, sovereignty, and human rights. The border is where the abstract concept of the state meets the physical reality of the individual.</p>
    `,
  },
  {
    slug: "diplomacy-in-a-multipolar-world",
    title: "Diplomacy in a Multipolar World",
    topic: "Foreign Policy",
    year: 2025,
    excerpt:
      "As global power diffuses, diplomacy is no longer dominated by a single hegemon but requires complex, multi-aligned strategies.",
    content: `
      <p>The unipolar moment is over. We have entered a messy, transitional multipolarity where middle powers—from India to Turkey to Brazil—exert significant influence, often refusing to align neatly with major power blocs.</p>
      
      <p>This shift demands a new kind of diplomacy. It is transactional, flexible, and often contradictory. Nations now practice "strategic autonomy," engaging with competing powers simultaneously to maximize national interest.</p>
      
      <p>For analysts, the challenge is to map these shifting alliances not as fixed blocs, but as fluid networks of interest. The binary logic of the Cold War no longer applies; today's adversary on security might be tomorrow's partner on climate change.</p>
    `,
  },
  {
    slug: "power-beyond-military-strength",
    title: "Power Beyond Military Strength",
    topic: "Soft Power",
    year: 2024,
    excerpt:
      "Examining how cultural influence, economic statecraft, and digital narratives shape modern hegemony.",
    content: `
      <p>Hard power—military might and economic coercion—remains the bedrock of state security. However, the ability to shape the preferences of others, to set the agenda, and to define legitimacy is where true long-term influence lies.</p>
      
      <p>We are witnessing a weaponization of narrative. In the information age, the story a nation tells about itself—and the story others believe—can be as potent as a carrier strike group. From K-Pop diplomacy to the moral authority claimed in climate negotiations, soft power is a critical domain of strategic competition.</p>
    `,
  },
];
