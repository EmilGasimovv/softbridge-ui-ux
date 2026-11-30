import {
  NavItem,
  HeroContent,
  FeatureItem,
  MenuCategory,
  MenuItem,
  GalleryItem,
  ContactInfo,
} from "@/types/landing";
import { buildWhatsAppUrl } from "@/lib/utils";

export const contactData: ContactInfo = {
  brandName: "soyuqbulaq_qabala",
  tagline: "Qəbələdə soyuq bulaq kənarında istirahət və təbii dadlar",
  city: "Qəbələ",
  address: "Soyuq Bulaq istiqaməti, Qəbələ rayonu",
  directionsNote: "Asfalt yol üzərində, rahat avtomobil dayanacağı mövcuddur.",
  workingHours: "Hər gün: 09:00 – 23:00",
  phoneDisplay: "+994 50 000 00 00",
  phoneRaw: "+994500000000",
  whatsappPhone: "994500000000",
  whatsappDefaultMessage:
    "Salam, soyuqbulaq_qabala restoranında masa bron etmək istəyirəm.",
  instagramHandle: "@soyuqbulaq_qabala",
  instagramUrl: "https://www.instagram.com/soyuqbulaq_qabala",
  mapExternalUrl: "https://maps.google.com/?q=Qabala+Azerbaijan",
};

export const navItems: NavItem[] = [
  { label: "Haqqımızda", href: "#about" },
  { label: "Menyu", href: "#menu" },
  { label: "Məkan", href: "#gallery" },
  { label: "Əlaqə", href: "#contact" },
];

export const heroData: HeroContent = {
  badge: "Qəbələ • Təbiət və Bulaq Kənarı",
  title: "Soyuq bulaq sərinliyində rahat süfrə və istirahət",
  subtitle:
    "Qəbələnin təbiət qoynunda, ailəniz və yaxınlarınızla birlikdə təzə hazırlanmış yerli təamların dadını çıxarın.",
  primaryCtaLabel: "WhatsApp ilə bron et",
  primaryCtaHref: buildWhatsAppUrl(
    contactData.whatsappPhone,
    contactData.whatsappDefaultMessage
  ),
  secondaryCtaLabel: "Menyuya bax",
  secondaryCtaHref: "#menu",
  highlights: [
    { label: "Mühit", value: "Bulaq kənarı" },
    { label: "Oturma zonaları", value: "Ailəvi və açıq hava" },
    { label: "İş rejimi", value: "09:00 – 23:00" },
  ],
};

export const featuresData: FeatureItem[] = [
  {
    id: "spring",
    iconName: "droplets",
    tag: "Təbiət",
    title: "Soyuq bulaq və sərin hava",
    description:
      "Yay aylarında belə təbii sərinlik və yaşıllıqla əhatə olunmuş sakit istirahət mühiti.",
  },
  {
    id: "grill",
    iconName: "flame",
    tag: "Mətbəx",
    title: "Təzə məhsullar və manqal",
    description:
      "Yerli kənd məhsulları ilə gündəlik hazırlanan isti yeməklər və köz üstü kabablar.",
  },
  {
    id: "family",
    iconName: "users",
    tag: "Rahatlıq",
    title: "Ailəvi və dost məclisləri",
    description:
      "Həm kiçik ailə süfrələri, həm də böyük qonaq qrupları üçün geniş və rahat masalar.",
  },
  {
    id: "nature",
    iconName: "trees",
    tag: "Məkan",
    title: "Açıq hava və qapalı zonalar",
    description:
      "Hava şəraitindən asılı olmayaraq həm açıq terraslada, həm də qapalı zalda xidmət.",
  },
];

export const menuCategories: MenuCategory[] = [
  { id: "hot", label: "İsti yeməklər" },
  { id: "grill", label: "Kabab və manqal" },
  { id: "breakfast", label: "Səhər yeməyi" },
  { id: "drinks", label: "Çay və sərin içkilər" },
];

export const menuItems: MenuItem[] = [
  {
    id: "sac-ici",
    categoryId: "hot",
    name: "Qəbələ sayağı sac içi",
    description: "Quzu və ya dana əti, kənd kartofu, tərəvəzlər və lavaş ilə.",
    portion: "2–3 nəfərlik",
    badge: "Seçilən",
  },
  {
    id: "buglama",
    categoryId: "hot",
    name: "Quzu buğlaması",
    description: "Öz buxarında bişmiş yumşaq quzu əti və təzə göyərtilər.",
    portion: "1 porsiya",
  },
  {
    id: "ciz-biz",
    categoryId: "hot",
    name: "Kənd sayağı cız-bız",
    description: "Təzə içalat, qızardılmış kartof və sumaxlı soğan ilə.",
    portion: "1 porsiya",
  },
  {
    id: "tike-kabab",
    categoryId: "grill",
    name: "Quzu tikə və lülə kabab",
    description: "Köz üzərində bişmiş kabab çeşidləri, manqal tərəvəzi ilə.",
    portion: "1 şiş",
    badge: "Manqal",
  },
  {
    id: "forel-manqal",
    categoryId: "grill",
    name: "Bulaq foreli (manqalda)",
    description: "Sərin bulaq suyunda yetişən təzə alabalıq, limon və narşərab ilə.",
    portion: "1 ədəd",
    badge: "Tövsiyə",
  },
  {
    id: "kend-seher",
    categoryId: "breakfast",
    name: "Qəbələ kənd səhər yeməyi",
    description: "Nehrə yağı, bal, qaymaq, kənd pendiri, yumurta və təndir çörəyi.",
    portion: "2 nəfərlik",
  },
  {
    id: "samovar-cay",
    categoryId: "drinks",
    name: "Samovar çayı dəstgahı",
    description: "Kəklikotulu qara çay, yerli mürəbbələr və çərəzlər ilə.",
    portion: "Çaynik",
  },
  {
    id: "kompot-ayran",
    categoryId: "drinks",
    name: "Ev kompotu və bulaq ayranı",
    description: "Mövsüm meyvələrindən hazırlanmış sərin içkilər və təbii ayran.",
    portion: "1 litr / stəkan",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Soyuq bulaq kənarı masalar",
    caption: "Suyun səsi və sərin kölgəlikdə açıq hava zonaları",
  },
  {
    id: "g2",
    title: "Ailəvi istirahət guşəsi",
    caption: "Geniş və rahat oturma yerləri",
  },
  {
    id: "g3",
    title: "Manqal və isti təamlar",
    caption: "Sifarişlə köz üzərində hazırlanan yeməklər",
  },
];
