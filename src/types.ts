export enum OnboardingStep {
  WELCOME = 'welcome',
  PROFILE = 'profile',
  CARETAKER = 'caretaker',
  SETUP_CHOICE = 'setup-choice',
  PHYSICAL = 'physical',
  MEDICAL = 'medical',
  HOSPITAL = 'hospital',
  CUSTOMIZE = 'customize',
  COMPLETE = 'complete'
}

export interface UserData {
  fullName: string;
  phone: string;
  language: string;
  gender: string;
  location: string;
  age: string;
  height: string;
  weight: string;
  dietType: string;
  medicalConditions: string[];
  medications: Medication[];
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  timing: string;
}

export interface CaretakerData {
  name: string;
  relation: string;
  phone: string;
  email: string;
  whatsapp: string;
}
