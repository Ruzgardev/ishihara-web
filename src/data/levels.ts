import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
import img7 from "../assets/7.png";
import img8 from "../assets/8.png";
import img9 from "../assets/9.png";
import img10 from "../assets/10.png";
import mask1 from "../assets/mask-1.svg";
import mask2 from "../assets/mask-2.svg";
import mask3 from "../assets/mask-3.svg";
import mask4 from "../assets/mask-4.svg";
import mask5 from "../assets/mask-5.svg";
import mask6 from "../assets/mask-6.svg";
import mask7 from "../assets/mask-7.svg";
import mask8 from "../assets/mask-8.svg";
import mask9 from "../assets/mask-9.svg";
import mask10 from "../assets/mask-10.svg";

export type Level = {
  id: number;
  image: string;
  mask: string;
  answer: number;
};

export const levels: Level[] = [
  { id: 1, image: img1, mask: mask1, answer: 1 },
  { id: 2, image: img2, mask: mask2, answer: 2 },
  { id: 3, image: img3, mask: mask3, answer: 3 },
  { id: 4, image: img4, mask: mask4, answer: 4 },
  { id: 5, image: img5, mask: mask5, answer: 5 },
  { id: 6, image: img6, mask: mask6, answer: 6 },
  { id: 7, image: img7, mask: mask7, answer: 7 },
  { id: 8, image: img8, mask: mask8, answer: 8 },
  { id: 9, image: img9, mask: mask9, answer: 9 },
  { id: 10, image: img10, mask: mask10, answer: 10 },
];
