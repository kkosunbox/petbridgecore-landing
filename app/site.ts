export const site = {
  name: "PetBridgeCore",
  koreanName: "펫브릿지코어",
  title: "PetBridgeCore | Official Website",
  description:
    "펫브릿지코어(PetBridgeCore)는 반려견 맞춤 수제간식 정기배송 서비스 꼬순박스와 사주, 점성술, MBTI, 타로를 담은 데일리 운세 서비스 운Pick을 운영합니다.",
  url: new URL("/", process.env.SITE_URL || "https://petbridgecore.com").href,
  socialImage: "/images/social-preview.jpg",
} as const;

export const company = {
  legalName: "PetBridge Core Co. Ltd.",
  ceo: "Jin-yeong Oh",
  registrationNumber: "355-87-03780",
  email: "support@petbridgecore.com",
  phone: "050-6665-2416",
  phoneHref: "tel:05066652416",
  address: {
    street: "#508-38, 5F, Ace Plaza, 288-31, Gimpohangang 11-ro",
    city: "Gimpo-si",
    region: "Gyeonggi-do",
    country: "Republic of Korea",
  },
} as const;

export const services = {
  kkosunbox: {
    name: "꼬순박스",
    href: "https://kkosunbox.com",
    socialLinks: [{
      platform: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/kkosunbox/",
      icon: "/icons/social/kkosunbox-instagram.svg",
    }],
  },
  woonpick: {
    name: "운Pick",
    href: "https://woonpick.com",
    socialLinks: [
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/woonpick.official/",
        icon: "/icons/social/woonpick-instagram.svg",
      },
      {
        platform: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@woonpickkr",
        icon: "/icons/social/woonpick-youtube.svg",
      },
    ],
  },
} as const;
