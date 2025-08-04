export interface CardData {
  id: number;
  image: string;
  date: string;
  title: string;
}

export const cardsData: CardData[] = [
  {
    id: 1,
    image: "https://placehold.co/302x160?text=Berita+Terkini",
    date: "Januari 2025",
    title:
      "Dynamical Evolution of Earth Mini-Moon 2020 CD3: Role of Invariant Manifold",
  },
  {
    id: 2,
    image: "https://placehold.co/302x160?text=Berita+Terkini",
    date: "Oktober 2024",
    title: "Morphology of NGC 6886 Using IFU Data",
  },
  {
    id: 3,
    image: "https://placehold.co/302x160?text=Berita+Terkini",
    date: "Oktober 2024",
    title: "Photometric Study of ZZ Mic Variable Star",
  },
  {
    id: 4,
    image: "https://placehold.co/302x160?text=Berita+Terkini", // Reusing for demonstration
    date: "September 2024",
    title:
      "Exploring Exoplanet Atmospheres with New Telescopes and Advanced Imaging Techniques", // Longer title for testing
  },
  {
    id: 5,
    image: "https://placehold.co/302x160?text=Berita+Terkini", // Reusing for demonstration
    date: "Augustus 2024",
    title:
      "The Impact of Solar Flares on Earth's Magnetosphere and Satellite Communications", // Longer title for testing
  },
];
