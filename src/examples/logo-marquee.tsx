import { LogoMarquee } from "@/components/dithercn/logo-marquee";

const logos = [
  { src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22250%22%20height%3D%2280%22%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%22246%22%20height%3D%2276%22%20rx%3D%2238%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22/%3E%3Ctext%20x%3D%22125%22%20y%3D%2253%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2238%22%20font-weight%3D%22700%22%3EACME%3C/text%3E%3C/svg%3E", alt: "Acme", ratio: 4 },
  {
    src: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22250%22%20height%3D%2280%22%3E%3Crect%20x%3D%222%22%20y%3D%222%22%20width%3D%22246%22%20height%3D%2276%22%20rx%3D%2238%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%224%22/%3E%3Ctext%20x%3D%22125%22%20y%3D%2253%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2238%22%20font-weight%3D%22700%22%3EGLOBEX%3C/text%3E%3C/svg%3E",
    alt: "Globex",
    ratio: 3.5,
    href: "#customers",
  },
];

export function Customers() {
  return <LogoMarquee logos={logos} label="Customers" />;
}
