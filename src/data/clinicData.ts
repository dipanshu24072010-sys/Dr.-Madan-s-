import clinicExteriorHero from '../assets/images/clinic_exterior_hero_1795936798896.jpg';

export interface DentalServiceItem {
  id: string;
  name: string;
  description: string;
  icon: 'stethoscope' | 'sparkles' | 'activity' | 'shieldCheck' | 'scissors' | 'crown' | 'layers';
}

export interface ClinicPhotoSlot {
  id: string;
  src: string;
  alt: string;
  label: string;
  objectPositionClass?: string;
}

export const CLINIC_DETAILS = {
  name: 'Dr. Madan’s Dental Clinic',
  shortBrand: 'Dr. Madan’s',
  brandSubtitle: 'Dental Clinic',
  doctorName: 'Dr. Kirt Madan',
  locality: 'Gudri Bazar, Ayodhya',
  addressShort: 'Khawaspura, near Gudri Bazar Chauraha, Gudri Bazar, Ayodhya, Uttar Pradesh 224001',
  addressFull:
    'Khawaspura, near Gudri Bazar Chauraha, Gudri Bazar, Ayodhya, Uttar Pradesh 224001, India',
  phoneDisplay: '+91 95653 32912',
  phoneHref: 'tel:+919565332912',
  whatsappNumber: '919565332912',
  whatsappChatHref:
    'https://wa.me/919565332912?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
  hoursSummary: 'Mon to Sat, 11 AM to 9 PM. Sunday closed.',
  hoursShort: 'Mon to Sat',
  hoursTime: '11 AM to 9 PM',
  ratingValue: '4.9',
  reviewCount: '497',
  googleMapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=26.7826,82.1515',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=26.7826,82.1515',
  coordinates: {
    lat: 26.7826,
    lng: 82.1515,
  },
};

export const HERO_PHOTO: ClinicPhotoSlot = {
  id: 'clinic-hero',
  src: clinicExteriorHero,
  alt: 'Exterior storefront of Dr. Madan’s Dental Clinic in Gudri Bazar, Ayodhya',
  label: 'Dr. Madan’s Dental Clinic Exterior',
  objectPositionClass: 'object-center',
};

export const DOCTOR_PHOTO: ClinicPhotoSlot = {
  id: 'doctor-portrait',
  src: '/assets/aistudio/Screenshot_2026-11-29-08-13-39-12_f383a2e2.jpg',
  alt: 'Dr. Kirt Madan at his consultation desk',
  label: 'Dr. Kirt Madan',
  objectPositionClass: 'object-[50%_47.5%]',
};

export const SERVICES: DentalServiceItem[] = [
  {
    id: 'consultation',
    name: 'Dental Consultation',
    description:
      'A careful check of your teeth and gums, with clear advice on what treatment, if any, you need.',
    icon: 'stethoscope',
  },
  {
    id: 'filling',
    name: 'Tooth Filling',
    description:
      'Repair of cavities and chipped teeth to restore comfort and protect the tooth from further decay.',
    icon: 'shieldCheck',
  },
  {
    id: 'rct',
    name: 'Root Canal Treatment (RCT)',
    description:
      'Treatment to clean and seal an infected tooth so it can be saved and your pain relieved.',
    icon: 'activity',
  },
  {
    id: 'scaling',
    name: 'Teeth Cleaning / Scaling',
    description:
      'Removal of plaque, tartar and stains to keep gums healthy and breath fresh.',
    icon: 'sparkles',
  },
  {
    id: 'extraction',
    name: 'Tooth Extraction',
    description:
      'Safe removal of a tooth that is badly damaged, infected or cannot be saved.',
    icon: 'scissors',
  },
  {
    id: 'crown',
    name: 'Crown / Cap',
    description:
      'A cap placed over a weak or treated tooth to restore its strength, shape and appearance.',
    icon: 'crown',
  },
  {
    id: 'implants',
    name: 'Dental Implants',
    description:
      'A fixed, long-term replacement for missing teeth, planned after a proper assessment.',
    icon: 'layers',
  },
];

export const GALLERY_PHOTOS: ClinicPhotoSlot[] = [
  {
    id: 'reception-waiting',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-06-34-26_d92f19a4.jpg',
    alt: 'Clinic reception counter and patient waiting area',
    label: 'Reception & Waiting Area',
    objectPositionClass: 'object-[50%_49%]',
  },
  {
    id: 'dental-treatment',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-12-48-13_d553887e.jpg',
    alt: 'Dental treatment in progress at Dr. Madan’s Dental Clinic',
    label: 'Dental Treatment',
    objectPositionClass: 'object-[50%_49.5%]',
  },
  {
    id: 'treatment-suite',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-11-27-23_f6ebb40c.jpg',
    alt: 'Dental treatment chair and examination lamp',
    label: 'Treatment Chair & Suite',
    objectPositionClass: 'object-[50%_49%]',
  },
  {
    id: 'main-operatory',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-06-41-11_1001dec8.jpg',
    alt: 'Main dental operatory with treatment chairs and glass entrance',
    label: 'Main Dental Operatory',
    objectPositionClass: 'object-[50%_49%]',
  },
  {
    id: 'clinic-pharmacy',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-07-16-02_a7f4f538.jpg',
    alt: 'In-house pharmacy and dental care counter',
    label: 'In-House Pharmacy',
    objectPositionClass: 'object-[50%_49.5%]',
  },
  {
    id: 'consultation-awards',
    src: '/assets/aistudio/Screenshot_2026-11-29-08-06-23-83_29ac5bbb.jpg',
    alt: 'Doctor consultation desk, clinical awards, and dental chairs',
    label: 'Consultation & Awards',
    objectPositionClass: 'object-[50%_49%]',
  },
];
