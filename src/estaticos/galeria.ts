import cat01 from "../assets/img/cats/cat01.jpg";
import cat02 from "../assets/img/cats/cat02.jpg";
import cat03 from "../assets/img/cats/cat03.jpg";
import cat04 from "../assets/img/cats/cat04.jpg";

import c01 from "../assets/img/cs/c01.jpg";
import c02 from "../assets/img/cs/c02.jpg";
import c03 from "../assets/img/cs/c03.jpg";
import c04 from "../assets/img/cs/c04.jpg";

import p01 from "../assets/img/ps/p01.jpg";
import p02 from "../assets/img/ps/p02.jpg";
import p03 from "../assets/img/ps/p03.jpg";
import p04 from "../assets/img/ps/p04.jpg";
import Wuchang from "../assets/img/20260906163711_1.jpg";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  description?: string;
}

export const catItems: GalleryItem[] = [
  {
    id: "cat-1",
    src: cat01,
    alt: "Cat 01",
    description: "Un michi durmiendo",
  },
  {
    id: "cat-2",
    src: cat02,
    alt: "Cat 02",
    description: "...Otro michi durmiendo",
  },
  {
    id: "cat-3",
    src: cat03,
    alt: "Cat 03",
    description: "Siamesa",
  },
  {
    id: "ps-4",
    src: p04,
    alt: "PS 04",
  },
];

export const csItems: GalleryItem[] = [
  {
    id: "cs-1",
    src: c01,
    alt: "CS 01",
    description: "Wuchang - perfect bride",
  },
  {
    id: "cs-2",
    src: c02,
    alt: "CS 02",
    description: "Mi deporte favorito",
  },
  {
    id: "cs-3",
    src: c03,
    alt: "CS 03",
    description: "La ciudad",
  },
  {
    id: "cs-4",
    src: c04,
    alt: "CS 04",
    description: "Paz",
  },
  {
    id: "cat-4",
    src: cat04,
    alt: "Cat 04",
    description: "Navidad del michi",
  },
];

export const psItems: GalleryItem[] = [
  {
    id: "ps-1",
    src: p01,
    alt: "PS 01",
  },
  {
    id: "ps-2",
    src: p02,
    alt: "PS 02",
  },
  {
    id: "ps-w",
    src: Wuchang,
    alt: "PS W",
    description: "Wuchang - previa de Honglan",
  },
  {
    id: "ps-3",
    src: p03,
    alt: "PS 03",
    description: "No me molestaría manejar esto",
  },
];
