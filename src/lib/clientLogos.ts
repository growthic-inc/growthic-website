export type ClientLogoShape = "wide" | "square";

export interface ClientLogoItem {
  id: string;
  src: string;
  alt: string;
  shape: ClientLogoShape;
}

/**
 * Verified Growthic client brands from thegrowthic.com & published case studies,
 * stored locally as tight-cropped transparent PNGs for uniform visual sizing.
 */
export const CLIENT_LOGOS: ClientLogoItem[] = [
  { id: "celio", src: "/images/clients/celio.png", alt: "celio*", shape: "wide" },
  { id: "paypal", src: "/images/clients/paypal.png", alt: "PayPal", shape: "wide" },
  { id: "jpmorgan", src: "/images/clients/jpmorgan.png", alt: "J.P. Morgan", shape: "wide" },
  { id: "groww", src: "/images/clients/groww.png", alt: "Groww", shape: "wide" },
  { id: "upgrad", src: "/images/clients/upgrad.png", alt: "upGrad", shape: "wide" },
  { id: "tech-mahindra", src: "/images/clients/tech-mahindra.png", alt: "Tech Mahindra", shape: "wide" },
  { id: "paytm", src: "/images/clients/paytm.png", alt: "Paytm", shape: "wide" },
  { id: "writesonic", src: "/images/clients/writesonic.png", alt: "Writesonic", shape: "wide" },
  { id: "crystal", src: "/images/clients/crystal.png", alt: "Crystal Crop Protection", shape: "square" },
  { id: "mxplayer", src: "/images/clients/mxplayer.png", alt: "MX Player", shape: "wide" },
  { id: "stockgro", src: "/images/clients/stockgro.png", alt: "StockGro", shape: "wide" },
  { id: "dmg", src: "/images/clients/dmg.png", alt: "Dhoomimal Art Gallery", shape: "square" },
  { id: "fitelo", src: "/images/clients/fitelo.png", alt: "Fitelo", shape: "wide" },
  { id: "yubha", src: "/images/clients/yubha.png", alt: "Yubha", shape: "wide" },
  { id: "french-crown", src: "/images/clients/french-crown.png", alt: "French Crown", shape: "wide" },
  { id: "motovolt", src: "/images/clients/motovolt.png", alt: "Motovolt", shape: "wide" },
  { id: "latentbridge", src: "/images/clients/latentbridge.png", alt: "LatentBridge", shape: "wide" },
  { id: "bexel", src: "/images/clients/bexel.png", alt: "Bexel", shape: "wide" },
  { id: "oryx", src: "/images/clients/oryx.png", alt: "Oryx Desert Salt", shape: "square" },
  { id: "actioncoach", src: "/images/clients/actioncoach.png", alt: "ActionCOACH", shape: "wide" },
];
