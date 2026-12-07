export type Language = 'ar' | 'fr' | 'en';

export type TreatmentCategory = 'whitening' | 'veneers' | 'cleaning' | 'prothesis';

export interface TreatmentService {
  id: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionFr: string;
  descriptionEn: string;
  iconName: 'Sparkles' | 'Smile' | 'ShieldCheck' | 'HeartPulse' | 'Activity' | 'CheckCircle2';
  featured?: boolean;
}

export interface BeforeAfterCase {
  id: string;
  treatmentType: TreatmentCategory;
  imageSrc: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  categoryAr: string;
  categoryFr: string;
  categoryEn: string;
  descriptionAr: string;
  descriptionFr: string;
  descriptionEn: string;
}

export interface AppointmentData {
  fullName: string;
  phone: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export interface OwnerReply {
  dateAr: string;
  dateFr: string;
  dateEn: string;
  textAr: string;
  textFr: string;
  textEn: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  avatarLetter: string;
  avatarBg: string;
  reviewCount: string;
  rating: number;
  dateAr: string;
  dateFr: string;
  dateEn: string;
  isNew?: boolean;
  commentAr: string;
  commentFr: string;
  commentEn: string;
  ownerReply?: OwnerReply;
}

export interface FaqItem {
  questionAr: string;
  questionFr: string;
  questionEn: string;
  answerAr: string;
  answerFr: string;
  answerEn: string;
}
