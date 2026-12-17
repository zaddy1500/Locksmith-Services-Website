export type ServiceCategory = 'all' | 'car' | 'home' | 'safe';

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: string;
  availability: string;
  icon: string;
  mobileIcon: string;
  description: string;
  mobileDescription: string;
}

export const SHOP_INFO = {
  name: 'ช่าง A กุญแจ',
  fullName: 'ร้าน ช่าง A กุญแจ',
  regionShort: 'เพชรบุรี – ประจวบฯ',
  regionFull: 'เพชรบุรี – ประจวบคีรีขันธ์',
  phoneDisplay: '089-112-1713',
  phoneRaw: '0891121713',
  phoneHref: 'tel:0891121713',
  lineId: '0891121713',
  facebookName: 'ช่าง A กุญแจ',
  facebookUrl: 'https://www.facebook.com/adisorn.chaam/',
  shopHours: '08:30 – 20:00 น.',
  shopHoursCompact: '08:00 – 20:00 น.',
  emergencyHours: '24 ชม.',
};

export const IMAGES = {
  hero: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBEeiqeNs-DYj9ARQXUykQehfjoXOmEzL0cXW6dLt3u92WOVCudHQ0Gsb1qJIIJTU3a36ei3e-MXmvNr3j33xcFQHliASdN2v1U3TokBB8YP07LDS8AI-dzq54BGnA75SVcScLM1wIcM8-6jJ3C5NED-Ep2pZqEQEegR4xOuEQj8O8LFgRsCDg0QW3HgmYeP2VZYGSin1ZbvBdOOnoNCWlAv0H0fPZpJJbkhx4Jqdan3odJiOAv7EkkfQ',
    alt: 'กุญแจรถยนต์สมาร์ทคีย์และดอกกุญแจทองเหลืองที่ตัดอย่างประณีตบนโต๊ะช่าง ช่าง A กุญแจ',
    fallbackIcon: 'key',
    fallbackLabel: 'ช่าง A กุญแจ — บริการทำกุญแจครบวงจร',
  },
  mobileService: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDRnUau5HanStOYwVtddW38uiY9u6xBI0zFvu3elg5T7h8o_4Piwsmo4HcDpOeVBDi0ygPB0G8ivR7LQ6V2-Fmh23ZHGnJaKmKw8xZ6jzauSeFzNOOhTigvF07Pe1vgr0gUUkpEGTlQ_29TSTpi2BnDvwr46JpXw0TZQhJhZZf-0K8NlFEXTX6YdrIFqIEEk0vG8CAiIwqbGPX88nmTXn4a13SF_Z_0b8i0EwfnCx-Z8b6Sxx3lGwGX6z4',
    alt: 'ช่าง ช่าง A กุญแจ กำลังโปรแกรมสมาร์ทคีย์รถยนต์นอกสถานที่',
    fallbackIcon: 'airport_shuttle',
    fallbackLabel: 'รถบริการนอกสถานที่ 24 ชม.',
  },
  inShopService: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD64LMB4VB1QhlgvxCkV0vLSbSmiRQJ92NVapW1tGyDksw_0SptIHCCyJ6KEDPWRH0AK-a24anGkXoYlnavDQF2DrZEoa593DiMlvAn_03gWesyBHISli-XBgigRh39JBrvutwRjnKJKj8vUhyrJj6R3yaFK6g5O92eJAV1dyx_AqBc4eUT60bY7fqB6lSzZt8eVUoGGv2gXUn3chyLQzJBAp-esFx_Wy7BFXflNp8wQHvE1-k_8kWzLfg',
    alt: 'เคาน์เตอร์หน้าร้าน ช่าง A กุญแจ พร้อมเครื่องตัดดอกกุญแจความแม่นยำสูง',
    fallbackIcon: 'storefront',
    fallbackLabel: 'บริการหน้าร้าน 08:30 – 20:00 น.',
  },
};

export const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'car', label: 'รถยนต์ / สมาร์ทคีย์' },
  { id: 'home', label: 'บ้าน / คอนโด' },
  { id: 'safe', label: 'ตู้เซฟ / ดิจิทัล' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'smart-key',
    category: 'car',
    title: 'สมาร์ทคีย์ & กุญแจฝังชิพ',
    availability: 'หน้าร้าน & นอกสถานที่',
    icon: 'directions_car',
    mobileIcon: 'key',
    description: 'ทำดอกใหม่กรณีหายหมด หรือเพิ่มดอกสำรอง Push Start และ Immobilizer',
    mobileDescription: 'ทำดอกใหม่กรณีหายหมด หรือเพิ่มดอกสำรอง Push Start และ Immobilizer',
  },
  {
    id: 'open-car',
    category: 'car',
    title: 'เปิดรถยนต์ 24 ชม.',
    availability: 'นอกสถานที่เท่านั้น',
    icon: 'lock_open',
    mobileIcon: 'directions_car',
    description: 'ลืมกุญแจไว้ในรถหรือท้ายรถ ปลดล็อกด้วยเครื่องมือเฉพาะทาง ไม่ทำให้ขอบยางและสีรถเสียหาย',
    mobileDescription: 'ลืมกุญแจไว้ในรถ ปลดล็อกด้วยเครื่องมือเฉพาะทาง ไม่ทำให้ขอบยางและสีรถเสียหาย',
  },
  {
    id: 'open-home',
    category: 'home',
    title: 'เปิดบ้าน คอนโด & ลูกบิด',
    availability: 'นอกสถานที่ 24 ชม.',
    icon: 'door_front',
    mobileIcon: 'door_front',
    description: 'เปิดประตูห้องพัก ลูกบิด กุญแจเขาควาย บานกระจกอะลูมิเนียม พร้อมบริการเปลี่ยนไส้กุญแจใหม่',
    mobileDescription: 'เปิดประตูห้องพัก ลูกบิด กุญแจเขาควาย บานกระจกอะลูมิเนียม พร้อมเปลี่ยนไส้กุญแจใหม่',
  },
  {
    id: 'copy-key',
    category: 'home',
    title: 'ปั๊มกุญแจ & คีย์การ์ดสำรอง',
    availability: 'บริการหน้าร้าน',
    icon: 'key',
    mobileIcon: 'vpn_key',
    description: 'ทำดอกสำรองกุญแจบ้าน กุญแจระบบเจาะหลุม, กุญแจม้วนประตูเหล็ก และก๊อปปี้คีย์การ์ดคอนโด',
    mobileDescription: 'ทำดอกสำรองกุญแจบ้าน กุญแจระบบเจาะหลุม และก๊อปปี้คีย์การ์ดคอนโด',
  },
  {
    id: 'open-safe',
    category: 'safe',
    title: 'เปิดตู้เซฟ & ตั้งรหัสใหม่',
    availability: 'นอกสถานที่ 24 ชม.',
    icon: 'shield_lock',
    mobileIcon: 'shield_lock',
    description: 'ลืมรหัสตู้เซฟ ระบบหมุนรหัส ระบบดิจิทัล หรือกุญแจเซฟหาย เปิดได้โดยไม่เจาะทำลายตู้',
    mobileDescription: 'ลืมรหัสตู้เซฟ ระบบหมุนรหัส ระบบดิจิทัล หรือกุญแจเซฟหาย เปิดได้โดยไม่เจาะทำลายตู้',
  },
  {
    id: 'gate-remote',
    category: 'safe',
    title: 'รีโมทรั้วบ้าน',
    availability: 'หน้าร้าน & นอกสถานที่',
    icon: 'pin',
    mobileIcon: 'garage_home',
    description: 'ก็อปรีโมทรั้วบ้าน ทำรีโมทขึ้นใหม่',
    mobileDescription: 'ก๊อปปี้รีโมทรั้วบ้าน ทำรีโมทชิ้นใหม่',
  },
];

export const COVERAGE_AREAS = [
  {
    id: 'phetchaburi',
    province: 'จังหวัดเพชรบุรี',
    icon: 'map',
    eta: 'เฉลี่ย 20–30 นาที',
    districtsShort: 'อ.เมืองเพชรบุรี • ชะอำ • ท่ายาง • บ้านลาด • เขาย้อย • บ้านแหลม • แก่งกระจาน',
    districtsDetailed: 'อ.เมืองเพชรบุรี • ชะอำ • ท่ายาง • บ้านลาด • เขาย้อย • บ้านแหลม • แก่งกระจาน • หนองหญ้าปล้อง',
  },
  {
    id: 'prachuap',
    province: 'จังหวัดประจวบคีรีขันธ์',
    icon: 'explore',
    eta: 'เฉลี่ย 20–35 นาที',
    districtsShort: 'หัวหิน • ปราณบุรี • สามร้อยยอด • กุยบุรี • อ.เมืองประจวบฯ',
    districtsDetailed: 'หัวหิน • ปราณบุรี • สามร้อยยอด • กุยบุรี • อ.เมืองประจวบคีรีขันธ์ และพื้นที่ใกล้เคียง',
  },
];
