import type { Article, ArticleRevision } from "@/server/db/schema";

export type StudyArticle = Article &
  Partial<ArticleRevision> & { type: "news" | "study" };

export const studiesData: StudyArticle[] = [
  {
    id: "3",
    slug: "dynamical-evolution-of-earth-mini-moon-2020-cd3",
    coverImageUrl: "https://placehold.co/302x160?text=Kajian+Terkini",
    status: "published",
    liveRevisionId: "3",
    draftRevisionId: "3",
    type: "study",
    createdAt: new Date("2025-01-10T10:00:00Z"),
    updatedAt: new Date("2025-01-10T10:00:00Z"),
    title:
      "Dynamical Evolution of Earth Mini-Moon 2020 CD3: Role of Invariant Manifold",
    subtitle: "A study of the temporary capture of a small asteroid by Earth.",
    contentHtml: `<p>A detailed analysis of the orbital dynamics of 2020 CD3, a mini-moon that temporarily orbited Earth. The study explores the role of invariant manifolds in its capture and eventual escape.</p>`,
  },
  {
    id: "4",
    slug: "morphology-of-ngc-6886-using-ifu-data",
    coverImageUrl: "https://placehold.co/302x160?text=Kajian+Terkini",
    status: "published",
    liveRevisionId: "4",
    draftRevisionId: "4",
    type: "study",
    createdAt: new Date("2024-10-20T10:00:00Z"),
    updatedAt: new Date("2024-10-20T10:00:00Z"),
    title: "Morphology of NGC 6886 Using IFU Data",
    subtitle:
      "Investigating the structure and composition of a planetary nebula.",
    contentHtml: `<p>This paper presents an analysis of the morphology of the planetary nebula NGC 6886 using Integral Field Unit (IFU) data. The study reveals complex structures and provides insights into the nebula's formation.</p>`,
  },
  {
    id: "5",
    slug: "photometric-study-of-zz-mic-variable-star",
    coverImageUrl: "https://placehold.co/302x160?text=Kajian+Terkini",
    status: "published",
    liveRevisionId: "5",
    draftRevisionId: "5",
    type: "study",
    createdAt: new Date("2024-10-15T10:00:00Z"),
    updatedAt: new Date("2024-10-15T10:00:00Z"),
    title: "Photometric Study of ZZ Mic Variable Star",
    subtitle: "Analyzing the light variations of a pulsating white dwarf.",
    contentHtml: `<p>A photometric study of the ZZ Ceti variable star ZZ Mic is presented. The analysis of its light curve reveals multiple pulsation modes, providing valuable information about the star's internal structure.</p>`,
  },
  {
    id: "6",
    slug: "exploring-exoplanet-atmospheres",
    coverImageUrl: "https://placehold.co/302x160?text=Kajian+Terkini",
    status: "published",
    liveRevisionId: "6",
    draftRevisionId: "6",
    type: "study",
    createdAt: new Date("2024-09-05T10:00:00Z"),
    updatedAt: new Date("2024-09-05T10:00:00Z"),
    title:
      "Exploring Exoplanet Atmospheres with New Telescopes and Advanced Imaging Techniques",
    subtitle:
      "A review of the latest methods for studying the atmospheres of planets outside our solar system.",
    contentHtml: `<p>This article reviews the current state of exoplanet atmospheric characterization, focusing on the capabilities of new telescopes and advanced imaging techniques. It discusses the challenges and future prospects of this exciting field.</p>`,
  },
  {
    id: "7",
    slug: "impact-of-solar-flares-on-earth-magnetosphere",
    coverImageUrl: "https://placehold.co/302x160?text=Kajian+Terkini",
    status: "published",
    liveRevisionId: "7",
    draftRevisionId: "7",
    type: "study",
    createdAt: new Date("2024-08-20T10:00:00Z"),
    updatedAt: new Date("2024-08-20T10:00:00Z"),
    title:
      "The Impact of Solar Flares on Earth's Magnetosphere and Satellite Communications",
    subtitle:
      "An investigation into the effects of solar activity on our planet's magnetic field and technology.",
    contentHtml: `<p>This study investigates the impact of solar flares on Earth's magnetosphere and the potential disruptions to satellite communications. It highlights the importance of space weather forecasting for protecting our technological infrastructure.</p>`,
  },
];
