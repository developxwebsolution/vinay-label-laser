export type GalleryItem = {
  id: string;
  category:
    | "Woven Labels"
    | "Printed Labels"
    | "Hang Tags"
    | "Laser Work"
    | "Garment Tags"
    | "Finished Products";
  image: string;
  caption: string;
};

export const galleryItems: GalleryItem[] = [
  { id: "g1", category: "Woven Labels", image: "/images/woven-labels.svg", caption: "Woven brand label" },
  { id: "g2", category: "Woven Labels", image: "/images/woven-labels-2.svg", caption: "Woven collar label" },
  { id: "g3", category: "Printed Labels", image: "/images/printed-labels.svg", caption: "Printed care label" },
  { id: "g4", category: "Printed Labels", image: "/images/satin-labels.svg", caption: "Satin printed label" },
  { id: "g5", category: "Hang Tags", image: "/images/hang-tags.svg", caption: "Cardboard hang tag" },
  { id: "g6", category: "Hang Tags", image: "/images/hang-tags-round.svg", caption: "Round hang tag" },
  { id: "g7", category: "Laser Work", image: "/images/laser-cutting.svg", caption: "Laser-cut detail" },
  { id: "g8", category: "Laser Work", image: "/images/laser-engraving.svg", caption: "Laser engraved surface" },
  { id: "g9", category: "Laser Work", image: "/images/acrylic-cutting.svg", caption: "Acrylic signage piece" },
  { id: "g10", category: "Garment Tags", image: "/images/garment-tags.svg", caption: "Garment identification tag" },
  { id: "g11", category: "Garment Tags", image: "/images/custom-tags.svg", caption: "Custom shaped tag" },
  { id: "g12", category: "Finished Products", image: "/images/pvc-tags.svg", caption: "Finished PVC tag" },
  { id: "g13", category: "Finished Products", image: "/images/heat-transfer-labels.svg", caption: "Heat transfer application" },
  { id: "g14", category: "Finished Products", image: "/images/sticker-labels.svg", caption: "Finished sticker label" },
  { id: "g15", category: "Woven Labels", image: "/images/fp-woven-collar.svg", caption: "Woven fashion label" },
  { id: "g16", category: "Laser Work", image: "/images/custom-branding.svg", caption: "Custom branding piece" },
];
