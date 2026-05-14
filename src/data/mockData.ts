import {
  Medication,
  MedicationIntake,
  MenstrualCycle,
  MigraineEpisode,
  PersonalNote,
  SymptomRecord,
  TachycardiaEpisode,
  UserProfile
} from "../domain/types";

export const today = "2026-05-13" as const;

export const userProfile: UserProfile = {
  id: "user-demo",
  displayName: "Mireya",
  locale: "es-ES",
  averageCycleLength: 28,
  averageBleedingLength: 5,
  cycleLengthRange: {
    min: 21,
    max: 38
  },
  hasIrregularCycles: true,
  pinEnabled: true,
  biometricEnabled: false,
  consentAcceptedAt: "2026-05-13T09:00:00+02:00"
};

export const menstrualCycles: MenstrualCycle[] = [
  {
    id: "cycle-2026-02",
    startDate: "2026-02-18",
    endDate: "2026-02-22",
    source: "real"
  },
  {
    id: "cycle-2026-03",
    startDate: "2026-03-18",
    endDate: "2026-03-22",
    source: "real"
  },
  {
    id: "cycle-2026-04",
    startDate: "2026-04-16",
    endDate: "2026-04-20",
    source: "real"
  },
  {
    id: "cycle-2026-05",
    startDate: "2026-05-12",
    source: "real",
    notes: "Sangrado real registrado desde calendario."
  }
];

export const symptomRecords: SymptomRecord[] = [
  {
    id: "symptom-1",
    date: "2026-05-07",
    symptomKey: "fatigue",
    label: "Fatiga",
    category: "general",
    intensity: 6,
    approximateTime: "18:00",
    comment: "Cansancio al final del dia.",
    tags: ["trabajo", "poco sueno"]
  },
  {
    id: "symptom-2",
    date: "2026-05-08",
    symptomKey: "migraineIntensity",
    label: "Migraña",
    category: "migraine",
    intensity: 7,
    approximateTime: "16:30",
    comment: "Empeora con luz intensa.",
    tags: ["fotofobia"]
  },
  {
    id: "symptom-3",
    date: "2026-05-09",
    symptomKey: "palpitations",
    label: "Palpitaciones",
    category: "cardiovascular",
    intensity: 5,
    approximateTime: "21:10",
    comment: "Despues de subir escaleras.",
    tags: ["actividad"]
  },
  {
    id: "symptom-4",
    date: "2026-05-10",
    symptomKey: "anxiety",
    label: "Ansiedad",
    category: "general",
    intensity: 6,
    approximateTime: "10:00",
    tags: ["estres"]
  },
  {
    id: "symptom-5",
    date: "2026-05-11",
    symptomKey: "migraineIntensity",
    label: "Migraña",
    category: "migraine",
    intensity: 8,
    approximateTime: "12:15",
    comment: "Tome medicacion pautada.",
    tags: ["nauseas", "medicacion"]
  },
  {
    id: "symptom-6",
    date: "2026-05-12",
    symptomKey: "periodPain",
    label: "Dolor menstrual",
    category: "general",
    intensity: 7,
    approximateTime: "09:20",
    tags: ["calor-local"]
  },
  {
    id: "symptom-7",
    date: "2026-05-12",
    symptomKey: "restingHeartRate",
    label: "FC reposo",
    category: "cardiovascular",
    intensity: 4,
    approximateTime: "08:00",
    comment: "82 lpm en reposo.",
    tags: ["wearable"]
  },
  {
    id: "symptom-8",
    date: "2026-05-13",
    symptomKey: "periodPain",
    label: "Dolor menstrual",
    category: "general",
    intensity: 5,
    approximateTime: "08:45",
    tags: ["dia-2"]
  },
  {
    id: "symptom-9",
    date: "2026-05-13",
    symptomKey: "dizziness",
    label: "Mareo",
    category: "cardiovascular",
    intensity: 3,
    approximateTime: "11:40",
    tags: ["leve"]
  }
];

export const tachycardiaEpisodes: TachycardiaEpisode[] = [
  {
    id: "tachy-1",
    date: "2026-05-09",
    approximateTime: "21:10",
    maxHeartRate: 132,
    durationMinutes: 12,
    perceivedTrigger: "Escaleras y calor",
    symptoms: ["palpitations", "shortnessOfBreath"],
    comment: "Cedió con reposo."
  },
  {
    id: "tachy-2",
    date: "2026-05-11",
    approximateTime: "19:05",
    maxHeartRate: 128,
    durationMinutes: 9,
    perceivedTrigger: "Estrés",
    symptoms: ["palpitations", "dizziness"]
  }
];

export const migraineEpisodes: MigraineEpisode[] = [
  {
    id: "migraine-1",
    date: "2026-05-08",
    approximateTime: "16:30",
    intensity: 7,
    aura: false,
    nausea: true,
    photophobia: true,
    durationHours: 5,
    medicationTaken: "Medicación pautada"
  },
  {
    id: "migraine-2",
    date: "2026-05-11",
    approximateTime: "12:15",
    intensity: 8,
    aura: true,
    nausea: true,
    photophobia: true,
    durationHours: 7,
    medicationTaken: "Medicación pautada"
  }
];

export const medications: Medication[] = [
  {
    id: "med-1",
    name: "Medicación pautada",
    notes: "Nombre oculto en demo."
  }
];

export const medicationIntakes: MedicationIntake[] = [
  {
    id: "intake-1",
    medicationId: "med-1",
    date: "2026-05-11",
    approximateTime: "12:30",
    reason: "Migraña"
  }
];

export const personalNotes: PersonalNote[] = [
  {
    id: "note-1",
    date: "2026-05-13",
    body: "Segundo dia de sangrado. Dolor mas manejable por la tarde.",
    tags: ["menstruacion", "dolor"]
  }
];

export const restingHeartRateTrend = [
  { date: "2026-05-07", value: 78 },
  { date: "2026-05-08", value: 81 },
  { date: "2026-05-09", value: 84 },
  { date: "2026-05-10", value: 80 },
  { date: "2026-05-11", value: 86 },
  { date: "2026-05-12", value: 82 },
  { date: "2026-05-13", value: 79 }
];

export const dailySymptomIntensity = [
  { date: "7", value: 6 },
  { date: "8", value: 7 },
  { date: "9", value: 5 },
  { date: "10", value: 6 },
  { date: "11", value: 8 },
  { date: "12", value: 7 },
  { date: "13", value: 5 }
];

export const phaseComparison = [
  { label: "Menstrual", value: 6 },
  { label: "Folicular", value: 3 },
  { label: "Ovulacion", value: 4 },
  { label: "Lutea", value: 7 }
];
