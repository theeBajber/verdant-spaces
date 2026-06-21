export interface Property {
  slug: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  tag: string;
  tagClass: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
}

export const properties: Property[] = [
  {
    slug: "the-swahili-suite",
    title: "The Swahili Suite",
    price: "Inquire",
    location: "Nairobi, Kenya",
    beds: 4,
    baths: 3,
    sqft: "3,600",
    tag: "Featured",
    tagClass: "bg-secondary text-on-secondary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAE8AaAUQLwEB1qIbcOodQC5gU0Hj8nI0hiWFr3DCkItpQ2KakbScG9pGWFVJe6L1BTy5rar9uueshT7wSdMwd7Cu7dcATfDJRDQ0EZF7YuJHkZTr0fDyaNW95mVMLlf4nyqS0Wq2tqebKFNo11xDHyvdE3fjTdVUZRKlkl-PTKbhmnIG3WugiBO8FYxmg7OJQt8DrHXr0bNTqmueCeLKo5pBI0AUNU2kdjSAj4DhVwdVeKivve9VEUkGkcXtIql_nCt6kGSXMlIjVn",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAE8AaAUQLwEB1qIbcOodQC5gU0Hj8nI0hiWFr3DCkItpQ2KakbScG9pGWFVJe6L1BTy5rar9uueshT7wSdMwd7Cu7dcATfDJRDQ0EZF7YuJHkZTr0fDyaNW95mVMLlf4nyqS0Wq2tqebKFNo11xDHyvdE3fjTdVUZRKlkl-PTKbhmnIG3WugiBO8FYxmg7OJQt8DrHXr0bNTqmueCeLKo5pBI0AUNU2kdjSAj4DhVwdVeKivve9VEUkGkcXtIql_nCt6kGSXMlIjVn",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeB-NLuqdwpN2vfuhS8ytNjOslQwI5rOa7caJGLSCqg6d9b5goc3mcc-gLeFf6IcNpE_hpGTfuPJM_HJ-h6uiwOEF2_4dDxz_6QCBjIvgQXJZoifSajfVOGBTGjJuyDtt2fPMj3XKI62r9glwVpYGmxVFDUAU_boSLViklVyUxmTLfCbulSsBr6iyLgAOCSEVMm2Pu5u7otAT39b-bqwCA8yIFGL0ShJTNLAStNXZY9rqtL14rLcam4gPMP_Zkp2FxN6HDG2AC8vtb",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBhjeBb9T3OLfRR5qW-H81lHrjEjMPkRQpTKFv813UE0jpoisXTEcU1vaRJ5nXsi9YMWQcf_-cW_cJzjzIr4SzIhEs9C6yMYj4wnC0c7NHZ1-B_5n-akn4hSUSw7jBUK0b8BvBUhrFHFoCOJdzU1qP59no-O0v9s2UdyehZhM6C2E7lXwe7LehQ3dSTPc6kGT_7WbGhjVtHtxLwSQ0pfA5qsTEK5ZdNvaKSKYR5o9513wFJRFxT-aPYFF0j6F6yQObxHbp0ZakQQFrG",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD9FNxpavvUnHyVuzlgsieaEsBaE1zMOj59DVfaKBtNZRG15lkWNHQPBf2kLZmpK9XiIbRzVdfpElFARXr812fS_hO6iw8C8d7ySNcDJmD-RZMYtyj0jt-ZTsbxk9LSEsuUNaC1qbJBTkjUBMjVg6f-tf11sJEEsrtT-LuLSgpQylUNSYrbnguqBD4Y6StcUxarWi2t0ft1Edw7SkjVfCo5v3YHFUMAMtRe5_3uggdJEAKjBOdQHh_mldMyZeVJ0hlAxJCvDrIY3STo",
    ],
    description:
      "A masterful integration of Kenyan coastal living and Mashrabiya patterns. This living room features bespoke geometric tiling that dances with natural shadows throughout the day.",
    features: [
      "Bespoke geometric tiling with natural light play",
      "Mashrabiya-inspired carved wood screens",
      "Open-plan living with panoramic views",
      "Handcrafted Swahili furniture pieces",
      "Indigenous stone and timber finishes",
    ],
  },

  {
    slug: "the-al-zaitun-villa",
    title: "The Al-Zaitun Villa",
    price: "KES 38,000,000",
    location: "Nairobi, Karen Estate",
    beds: 5,
    baths: 4,
    sqft: "4,200",
    tag: "For Sale",
    tagClass: "bg-primary text-on-primary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtUXgN29-3KWdj066VbukYmc4BcXbQTQa9ZfYFFgnwfUu5oAmYskuLVIOUT5udcQWdez0XB1_uDZXKAj1blylYSk30FmlS31rdFEOjpjhpjXeU0zbqLzgGx0ifu4el1qWMTaHxujg3WGwL3jKemJ_zYrYlo6FcNaDc1GXK3Ig4yx5cTEF9jZU3-5dVpCC738cvu1i3YQ7u3NWDGW4ZZ64D0zi_xWt93x8QHDckB_3ANLufGdvOGVpe36VkYUCFEsEswRhkWNeHpQZW",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtUXgN29-3KWdj066VbukYmc4BcXbQTQa9ZfYFFgnwfUu5oAmYskuLVIOUT5udcQWdez0XB1_uDZXKAj1blylYSk30FmlS31rdFEOjpjhpjXeU0zbqLzgGx0ifu4el1qWMTaHxujg3WGwL3jKemJ_zYrYlo6FcNaDc1GXK3Ig4yx5cTEF9jZU3-5dVpCC738cvu1i3YQ7u3NWDGW4ZZ64D0zi_xWt93x8QHDckB_3ANLufGdvOGVpe36VkYUCFEsEswRhkWNeHpQZW",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDyZPXGqxQUxY1M2wXwbCNct6vFjjv5r_bxj66cCrY587X2r9iNqgvUux9j7QqVN1Z9ersF3jlRinVUF4Cb5en8mQZ7Wt_zLdeOBamvtkw2ueVR8zf8txDDrjxU7x5cAoL1wIlilRkt2LLDWGwsZ5ULwJkS8uJ4sPbE4eAsI69ZMOjoduK04TFJ14IZvz1UcELcl9G458hSJSKm8z5B_Z5At_H0s_wk_E3O8pTqiaJ7rFRJJ_pcZZV5hfHkEQZNRn1WxrApqTdzR6yg",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB8xagPdUiJ6srXQq5sGQmw81iKRy0I7S-g0L78xGxG00MWyIIXa7Phi7WTTaNXXe66Q2I8n3HRbSRjHmOb4pXHcUJKfApFj6iUenDJCwEvtXCHc8S1KH6EwU_yJUjvqoxqCTEFe4SPw676_nKxdRJ5d-3kdRgIAOxy9WcmVBWxuHS5OR-_CLfTwBinCNnGqVB696drqh-dY_oUq1pnjkt1KTyR0ci-6qvOm3gBJ-uCyshTisQxndwJdeJTdu2NaCn-nM_X1Qp9QWuV",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5zIQRlhMxYYCCKUESNnZhngKvCocXXpjrnb9FNr8XsjjYk7sMtARMdWMf4JBBfKEJjVwq0PL8Rd993ICYCKm-1VlkIJnuwMwtF9bitwvAL4R8MNMegyOkknd-H7RLuKRtEegbhFAVJH8CDUAxynAeXqoZl4SYRYHJELar7Wqxuq6kcqh7T-T433HHDeRCBRmb_k659FYvhf1n5L76iDxZ3jCsd7GDoM1Q17ATtAVBULTERqzSvthZCCowiUkmyskbOrqwHD1cZBcM",
    ],
    description:
      "A masterpiece of modern living nestled in the prestigious Karen Estate. This five-bedroom villa seamlessly blends Arabic architectural motifs with Kenyan artisan craftsmanship. Soaring mashrabiya screens cast intricate shadow patterns across terrazzo floors, while bi-fold doors open onto a private garden with an infinity pool overlooking the Ngong Hills.",
    features: [
      "Private infinity pool with hillside views",
      "Mashrabiya-inspired screened windows",
      "Terrazzo flooring with hand-cut geometric inlay",
      "Chef's kitchen with marble finishes",
      "Rooftop terrace with outdoor majlis",
    ],
  },
  {
    slug: "coastal-sanctuary",
    title: "Coastal Sanctuary",
    price: "KES 32,000,000",
    location: "Watamu, Ocean Front",
    beds: 6,
    baths: 0,
    sqft: "6,800",
    tag: "New Listing",
    tagClass: "bg-secondary text-on-secondary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQKtD_Eg9fnq8X7nswr0pzAeJNbNYaSjH8lYL5v2hOLLoeWxZBJA6xNHNoux1NlyerCSuZ90080nNE-6m2ju8nxGsMZXgY5cSHSjsvrF8Aj6DYQ4qb48V9ablR-EaNf53TCbSKaLsq6RsaWvLrCIEThfjneXzC0RCq8CyDXqPBO5iK7KTiOeGEPzNmdxgHIFvwYtLaFFOlNiifr-226xBCvlYT28AqKd1JF-z9ROiuGn8cx7D1s0ECsgotgzOzJeFxyBb5KhvxVsJ8",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQKtD_Eg9fnq8X7nswr0pzAeJNbNYaSjH8lYL5v2hOLLoeWxZBJA6xNHNoux1NlyerCSuZ90080nNE-6m2ju8nxGsMZXgY5cSHSjsvrF8Aj6DYQ4qb48V9ablR-EaNf53TCbSKaLsq6RsaWvLrCIEThfjneXzC0RCq8CyDXqPBO5iK7KTiOeGEPzNmdxgHIFvwYtLaFFOlNiifr-226xBCvlYT28AqKd1JF-z9ROiuGn8cx7D1s0ECsgotgzOzJeFxyBb5KhvxVsJ8",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfJK3k3dYVbeQkN4TFOUm2VwWk2iOpNWs3dzMbU90JuCWNaGAiMPgEdCS8LcPGvrDyyunfl3anZ7hMRU-iYiAaZWUQ7K3wj1B3RfYtG3l5wjNb9X5bbIOqjUPNpZfPD9EoLsMidOyJcH1FOdNQsIg6a6norl0bWeQZV7YnHGB_FjzDQ52kBL3IpGItIPKLZAjoted5I9sP52g5N3sNQuJbp24bdixZlceTdcKSkZZkC_SGAvEKAY1DX__yRp5KNimQJYm-ZclpQses",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfjKRmQzkROdJIrmqd8MMIRUhNz8ShKnpGriTjRa3piH2nuyCuQ3vftOieco_ksvb24zgdr5Jj0KbIe8me5Y-RafeUlcydGnSyKrzaZM6W_7iUbQ8ah38GFjB1xnmYBC67R64WGLn4ErvaBIFlrakLCqqx-GzfO1HIOyiATEexl0FGoB-uigrLJtrMtNSXWE6MxDNoFdO2VuuvthxkfFUmpksxmoKWVdaPxzofPXGCxbUUoOWb0_oirfNQp-JVwd-zRMg8Wg6Umz_E",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-NwAx7oVGT-gJeWuBmWDZHX28vtDDCsf0L8Y96xXd844AAevwBcpXB8JwKvLeUT-T1ZsEGEh3teLR6xS-rxhCypjJ6Ucr3tr5_o7GYI6fJgTvgOzIoIPsV09kNRTDvcFiIwIrHNxk72lAdx717fe8isMcwxXN58Iu-7jEMWavIF7rJsvZMmCQd8eetlaMduSiUIcUQ89Cj1GUQfuCI1Xok9YWOkjUXMOROEItvaRVgFaycq0ZkXTgzbTCnGfwZrSI6eg3IXZ8Lq6E",
    ],
    description:
      "An ocean-front estate on the pristine Watamu coast, where Swahili coral-stone architecture meets contemporary luxury. The open-plan living pavilion frames panoramic Indian Ocean views, with a private infinity pool descending toward a white-sand beach. Every sunrise here is a living painting.",
    features: [
      "Direct beach access with private jetty",
      "Swahili coral-stone walls with lime plaster",
      "Infinity pool cascading toward the ocean",
      "Outdoor shower gardens with indigenous flora",
      "Thatched roof bandas for al fresco dining",
    ],
  },
  {
    slug: "the-sky-atrium",
    title: "The Sky Atrium",
    price: "KES 18,500,000",
    location: "Nairobi, Westlands",
    beds: 3,
    baths: 0,
    sqft: "2,900",
    tag: "For Sale",
    tagClass: "bg-primary text-on-primary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIo7sNocw9EH6Mi5KoXszRFXyygortFiFyA4OnJxVG80Pv4tlD6V6GAoUy2IeCaVGuLL-F6Hqk_o-Aw4pBuc0mk8_piuCrq55aqwvm5wFxru23_kfgbZB4qTEepnbQpnkRkvQgHs0Qa_J96z6JFqGQSDQHALvMjYoUuJCBRYSZb94eVbrCRRfk7RsKzftNfWKNI4ofoHyiDTjbjzDRepipYBI8Xl0FX-zp5CsF1bOYt2hr9VaUzwj9PjF9aQ3-i6BbS19TG5_FKnSp",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIo7sNocw9EH6Mi5KoXszRFXyygortFiFyA4OnJxVG80Pv4tlD6V6GAoUy2IeCaVGuLL-F6Hqk_o-Aw4pBuc0mk8_piuCrq55aqwvm5wFxru23_kfgbZB4qTEepnbQpnkRkvQgHs0Qa_J96z6JFqGQSDQHALvMjYoUuJCBRYSZb94eVbrCRRfk7RsKzftNfWKNI4ofoHyiDTjbjzDRepipYBI8Xl0FX-zp5CsF1bOYt2hr9VaUzwj9PjF9aQ3-i6BbS19TG5_FKnSp",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSFB50-utlbiqIWPyaK865OM5cjSZTbR2gk9OZzjZuuZ-HsOGVw4WlECirziuIwOEsdpY52jOB_9pAa4sdiBfojiTc4MK8WGq-yk_kociNTKcs3op3nf-1d4r3srFA0pzbwwGLHsrrrdmNFFnUtDfNO51dJPGBVuwXypPr-JjdrUmbozlbUFx2UFD3Onq25jRuR2pd01Tp7g1Qq0ZXaJK9HZ_0dNlJ6-gEkLl_0acoXwfDi5QPiSgpejKO9dzielTkIZla7dBH9QmG",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBGkHLXqu4tSRP7fPNR700NuJ2Xkmetga1ASeY3NqUuq5InT44eF4ItQ5Zw3kEAtYGIRhoj99mDLrSlGIHgblExEWv_cSYroNJjARt_7JF54VnSsrj75LbaZb7SQ2hHXDTePDrsCSrxZle2FJk5qCK7u4SaUK7CjsbJjAwgZwulGBv16-sfEswDerRsZk3F1Hwi3Tf1jYA-MkPa-mlATW-cAEMb5u7XHiXuSszt-IJtFbCAA8dDvrIm57F8A5lX-H5NwrLS2_HBYM2",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBHyl9wVbXmbgAYb10RBzCOmDKosquMp_lBkGfyx8geLnNktw_uWaPMuz-ZGt-D_A7O7UEGrJYEpAQ11rvX5h7unxOr0_74aHv2-dSPFoNl_ZqzjiDRhR53AB0zs53XAGR3Sl0CMexx7Ctv0C9laYIQKNsRzkw2jjgRpvsnFpwoiarTBp2vdMv8bcXv_yxmu8MqW9rgGnROIn1O9OSXL3gkr82M3is-x8saQ6W2WZHETxca2stj67ncyb-AXsu_zGhPAqb_XsBWoFdE",
    ],
    description:
      "A penthouse in the sky — this Westlands gem features a spectacular double-height atrium that fills the home with golden light. The interior combines minimalist lines with bespoke Arabic tilework, creating a serene urban sanctuary above the city. A private rooftop garden offers 360-degree views of Nairobi and Mount Kenya beyond.",
    features: [
      "Double-height atrium with skylight",
      "Bespoke zellige tile feature wall",
      "Private rooftop garden with city views",
      "Smart home automation system",
      "Two secure parking bays with EV charging",
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
