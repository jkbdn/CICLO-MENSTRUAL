export type ISODate = `${number}-${number}-${number}`;

export type CyclePhase = "menstruation" | "follicular" | "ovulation" | "luteal";

export type SymptomCategory = "cardiovascular" | "migraine" | "general";

export type SymptomKey =
  | "palpitations"
  | "restingHeartRate"
  | "tachycardia"
  | "dizziness"
  | "shortnessOfBreath"
  | "chestPain"
  | "headache"
  | "migraineIntensity"
  | "aura"
  | "nausea"
  | "photophobia"
  | "periodPain"
  | "fatigue"
  | "mood"
  | "anxiety"
  | "sleep"
  | "appetite"
  | "bloating"
  | "musclePain"
  | "stress"
  | "activity"
  | "hydration";

export interface UserProfile {
  id: string;
  displayName: string;
  locale: string;
  averageCycleLength: number;
  averageBleedingLength: number;
  cycleLengthRange: {
    min: number;
    max: number;
  };
  usesHormonalContraception?: boolean;
  hasIrregularCycles?: boolean;
  consentAcceptedAt?: string;
  pinEnabled: boolean;
  biometricEnabled: boolean;
}

export interface MenstrualCycle {
  id: string;
  startDate: ISODate;
  endDate?: ISODate;
  source: "real" | "estimated";
  notes?: string;
}

export interface CycleDay {
  date: ISODate;
  cycleDay: number;
  phase: CyclePhase;
  isPeriodDay: boolean;
  source: "real" | "estimated";
}

export interface SymptomRecord {
  id: string;
  date: ISODate;
  symptomKey: SymptomKey;
  label: string;
  category: SymptomCategory;
  intensity: number;
  approximateTime?: string;
  comment?: string;
  tags: string[];
}

export interface TachycardiaEpisode {
  id: string;
  date: ISODate;
  approximateTime?: string;
  maxHeartRate?: number;
  durationMinutes?: number;
  perceivedTrigger?: string;
  symptoms: SymptomKey[];
  comment?: string;
}

export interface MigraineEpisode {
  id: string;
  date: ISODate;
  approximateTime?: string;
  intensity: number;
  aura: boolean;
  nausea: boolean;
  photophobia: boolean;
  durationHours?: number;
  medicationTaken?: string;
  comment?: string;
}

export interface Medication {
  id: string;
  name: string;
  dose?: string;
  unit?: string;
  prescribedBy?: string;
  notes?: string;
}

export interface MedicationIntake {
  id: string;
  medicationId: string;
  date: ISODate;
  approximateTime?: string;
  dose?: string;
  reason?: string;
}

export interface PersonalNote {
  id: string;
  date: ISODate;
  body: string;
  tags: string[];
}

export interface DashboardMetrics {
  currentPhase: CyclePhase;
  cycleDay: number;
  nextPeriodStart: ISODate;
  averageCycleLength: number;
  dominantSymptomLabel: string;
  tachycardiaEpisodeCount: number;
  migraineDayCount: number;
  averageSymptomIntensity: number;
}

export interface PatternInsight {
  id: string;
  tone: "info" | "care" | "medical";
  title: string;
  body: string;
}
