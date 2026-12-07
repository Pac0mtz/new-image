export interface ServiceInfo {
  slug: string;
  img: string;
  imgAlt: string;
  num: string;
}

export const SERVICES_INFO: ServiceInfo[] = [
  { slug: "cuts-fades", img: "/assets/svc-fade.jpg", imgAlt: "Barber giving a skin fade haircut", num: "01" },
  { slug: "color-styling", img: "/assets/svc-color.jpg", imgAlt: "Glossy balayage waves in warm brown tones", num: "02" },
  { slug: "kids-haircuts", img: "/assets/svc-kids.jpg", imgAlt: "Salon chair with a kids haircut cape", num: "03" },
  { slug: "nails-beauty", img: "/assets/svc-nails.jpg", imgAlt: "Manicured hands with nude polish", num: "04" },
];

export const SVC_KEYS: Record<string, { h: string; p: string; es: string; l: string; inc: string[]; note: string; flourish: string }> = {
  "cuts-fades": {
    h: "s1.h", p: "s1.p", es: "s1.es", l: "l.cuts-fades", flourish: "p.cuts-fades",
    inc: ["i.cuts-fades.0", "i.cuts-fades.1", "i.cuts-fades.2", "i.cuts-fades.3", "i.cuts-fades.4"],
    note: "n.cuts-fades",
  },
  "color-styling": {
    h: "s2.h", p: "s2.p", es: "s2.es", l: "l.color-styling", flourish: "p.color-styling",
    inc: ["i.color-styling.0", "i.color-styling.1", "i.color-styling.2", "i.color-styling.3", "i.color-styling.4"],
    note: "n.color-styling",
  },
  "kids-haircuts": {
    h: "s3.h", p: "s3.p", es: "s3.es", l: "l.kids-haircuts", flourish: "p.kids-haircuts",
    inc: ["i.kids-haircuts.0", "i.kids-haircuts.1", "i.kids-haircuts.2", "i.kids-haircuts.3", "i.kids-haircuts.4"],
    note: "n.kids-haircuts",
  },
  "nails-beauty": {
    h: "s4.h", p: "s4.p", es: "s4.es", l: "l.nails-beauty", flourish: "p.nails-beauty",
    inc: ["i.nails-beauty.0", "i.nails-beauty.1", "i.nails-beauty.2", "i.nails-beauty.3", "i.nails-beauty.4"],
    note: "n.nails-beauty",
  },
};
