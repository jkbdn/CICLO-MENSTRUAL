import { CyclePhase } from "./types";

export interface PhaseEducation {
  phase: CyclePhase;
  name: string;
  shortName: string;
  hormoneSummary: string;
  possibleSymptoms: string;
  selfCare: string;
  disclaimer: string;
}

export const phaseEducation: Record<CyclePhase, PhaseEducation> = {
  menstruation: {
    phase: "menstruation",
    name: "Menstruacion",
    shortName: "Menstrual",
    hormoneSummary:
      "El ciclo empieza con el sangrado. Los niveles de estrogeno y progesterona suelen estar bajos.",
    possibleSymptoms:
      "Pueden aparecer dolor menstrual, cansancio, migraña, mareo, cambios de animo o mas sensibilidad corporal.",
    selfCare:
      "Prioriza descanso, calor local si te ayuda, hidratacion y registra cualquier sintoma intenso o nuevo.",
    disclaimer:
      "Cada cuerpo es diferente. Esta informacion es orientativa y no sustituye una valoracion sanitaria."
  },
  follicular: {
    phase: "follicular",
    name: "Fase folicular",
    shortName: "Folicular",
    hormoneSummary:
      "El estrogeno suele aumentar de forma gradual mientras el cuerpo prepara la ovulacion.",
    possibleSymptoms:
      "Algunas personas notan mas energia; otras siguen con fatiga, dolor, palpitaciones o cambios de sueño.",
    selfCare:
      "Observa tu energia real, ajusta actividad fisica y compara sintomas con ciclos previos.",
    disclaimer:
      "Las fases son una estimacion basada en tus registros. Los ciclos irregulares pueden desplazar fechas."
  },
  ovulation: {
    phase: "ovulation",
    name: "Ovulacion",
    shortName: "Ovulacion",
    hormoneSummary:
      "La ovulacion suele ocurrir aproximadamente 14 dias antes de la siguiente menstruacion estimada.",
    possibleSymptoms:
      "Puede haber flujo mas elastico, molestias pélvicas, cambios de energia, migraña o sensibilidad corporal.",
    selfCare:
      "Registra si notas dolor, mareo, migraña, palpitaciones o cambios de frecuencia cardiaca.",
    disclaimer:
      "La app no confirma ovulacion. Solo estima una ventana probable segun la duracion de tu ciclo."
  },
  luteal: {
    phase: "luteal",
    name: "Fase lutea",
    shortName: "Lutea",
    hormoneSummary:
      "Tras la ovulacion, la progesterona suele subir y luego puede bajar antes de la menstruacion.",
    possibleSymptoms:
      "Pueden aparecer hinchazon, cambios de animo, ansiedad, fatiga, migrañas, dolor o palpitaciones.",
    selfCare:
      "Cuida sueño, comidas regulares, hidratacion y anota desencadenantes percibidos.",
    disclaimer:
      "Si los sintomas son intensos, nuevos, persistentes o empeoran, consulta con un profesional sanitario."
  }
};
