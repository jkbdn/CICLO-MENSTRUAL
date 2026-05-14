# Diario de Salud Ciclica

Prototipo inicial de una app movil tipo diario de salud menstrual y sintomas medicos. La app esta pensada como diario personal y herramienta de visualizacion de patrones. No diagnostica, no recomienda tratamientos y no sustituye una consulta sanitaria.

## A. Descripcion Funcional

La aplicacion ayuda a una persona a registrar menstruaciones reales, estimar fases del ciclo, anotar sintomas diarios y observar patrones entre fase hormonal y sintomas como palpitaciones, taquicardia, migraña, fatiga, dolor, mareos, ansiedad o sueño.

Principios de producto:

- Registro real por encima de prediccion: cuando la usuaria introduce una menstruacion real, el calendario recalcula el ciclo.
- Visual primero: tarjetas, calendario coloreado, graficos simples y lenguaje breve.
- Orientativo, no diagnostico: los avisos son hipotesis de seguimiento, nunca conclusiones clinicas.
- Privacidad por defecto: datos sensibles en local, bloqueo opcional y exportacion controlada.
- Flexible con ciclos irregulares: se usan medias, rangos y fuentes de datos real/estimada.

Funciones principales:

- Dashboard con fase actual, dia del ciclo, proxima menstruacion, sintomas dominantes y resumen semanal.
- Calendario mensual con menstruacion real, fases, ventana ovulatoria y dias estimados.
- Registro diario con sintomas cardiovasculares, migraña y sintomas generales.
- Graficos por dia, fase, frecuencia cardiaca y dias con migraña.
- Perfil con PIN, biometria, modo oscuro, exportacion y borrado total.

## B. User Stories

- Como usuaria, quiero registrar el inicio real de mi menstruacion para que la app no dependa solo de estimaciones.
- Como usuaria, quiero marcar el final del sangrado para conocer la duracion real de mi menstruacion.
- Como usuaria con ciclos irregulares, quiero que las predicciones se ajusten con mis ciclos registrados.
- Como usuaria, quiero ver en que fase estoy y leer una explicacion corta y clara.
- Como usuaria, quiero registrar palpitaciones, frecuencia cardiaca en reposo, taquicardia, mareo y falta de aire.
- Como usuaria con migrañas, quiero registrar intensidad, aura, nauseas, fotofobia, medicacion y duracion.
- Como usuaria, quiero anotar fatiga, dolor, ansiedad, sueño, apetito, hinchazon, estres, actividad e hidratacion.
- Como usuaria, quiero ver si mis sintomas se concentran en la fase lutea o antes de la menstruacion.
- Como usuaria, quiero exportar un PDF o CSV para llevar informacion ordenada a una consulta.
- Como usuaria, quiero borrar todos mis datos y bloquear la app con PIN o biometria.

## C. Arquitectura Tecnica Recomendada

Stack:

- Expo + React Native + TypeScript.
- Persistencia local con `expo-sqlite`.
- Secretos, PIN derivado o claves locales con `expo-secure-store`.
- Bloqueo con biometria usando `expo-local-authentication`.
- Graficos con `victory-native` para produccion; el prototipo incluye graficos ligeros con `react-native-svg`.
- Arquitectura modular: `domain`, `data`, `storage`, `components`, `screens`.

Capas:

- UI: pantallas mobile-first y componentes reutilizables.
- Domain: calculos de ciclo, fase, metricas e insights.
- Storage: esquema SQLite y repositorios.
- Privacy: control de consentimiento, bloqueo, exportacion y borrado.
- Analytics local: patrones calculados en dispositivo, sin enviar salud a terceros por defecto.

Recomendacion de backend futuro:

- Mantener modo local-first.
- Sincronizacion opcional cifrada extremo a extremo.
- Backend solo si hay cuenta, multi-dispositivo o backup voluntario.
- Separar identidad, datos clinicos y telemetria tecnica.

## D. Modelo De Datos

Entidades principales:

- `UserProfile`: nombre visible, locale, duracion media de ciclo, duracion media de sangrado, rango irregular, consentimiento, PIN y biometria.
- `MenstrualCycle`: fecha de inicio, fecha de fin, fuente real/estimada y notas.
- `CycleDay`: fecha, dia del ciclo, fase, si es menstruacion y fuente real/estimada.
- `SymptomRecord`: sintoma, categoria, intensidad 0-10, hora aproximada, comentario y etiquetas.
- `TachycardiaEpisode`: hora, frecuencia maxima, duracion, desencadenante percibido y sintomas asociados.
- `MigraineEpisode`: intensidad, aura, nauseas, fotofobia, duracion y medicacion.
- `Medication`: nombre, dosis, unidad, notas.
- `MedicationIntake`: medicacion, fecha, hora, dosis y motivo.
- `PersonalNote`: nota libre y etiquetas.

El esquema SQL base esta en [src/storage/schema.ts](./src/storage/schema.ts).

## E. Wireframes Textuales Moviles

### Home / Dashboard

```text
[Hola, Mireya]
[Subtexto: lectura visual de ciclo y sintomas]

[Card fase actual]
  [Pill Menstrual real]                         [Dia 2]
  Menstruacion
  Explicacion hormonal breve
  Sintomas posibles
  Nota orientativa

[Card Proxima regla] [Card Ciclo medio]
[Card Sintoma dominante] [Card Taquicardia]
[Card Migraña] [Card Intensidad media]

[Grafico sintomas por dia]
[Avisos suaves]

[Bottom nav: Inicio | Calendario | Registrar | Graficos | Perfil]
```

### Calendario Menstrual

```text
[Mayo de 2026]
[Inicio hoy] [Fin hoy]

[Grid mensual 7x6]
  Colores: menstruacion, folicular, ovulacion, lutea
  Borde oscuro: dato real
  Punto suave: estimado

[Leyenda]
[Detalle del dia seleccionado]
[Historico reciente de ciclos]
```

### Registro Diario

```text
[13 may]
[Promedio activo] [Hora]

[Card Cardiovascular]
  FC reposo
  Palpitaciones 0-10
  Taquicardia 0-10
  Mareo 0-10
  Falta de aire 0-10
  Dolor toracico 0-10
  Desencadenantes

[Card Migraña]
  Aura si/no
  Dolor de cabeza 0-10
  Intensidad migraña 0-10
  Nauseas 0-10
  Fotofobia 0-10
  Medicacion
  Duracion

[Card Generales]
  Dolor menstrual, fatiga, animo, ansiedad, sueño,
  apetito, hinchazon, dolor muscular, estres,
  actividad, hidratacion

[Etiquetas] [Comentario libre] [Guardar]
```

### Detalle De Dia

```text
[Fecha]
[Dia del ciclo + fase]
[Autocuidado orientativo]
[Sintomas registrados]
[Notas personales]
[Medicacion tomada]
```

### Historico De Ciclos

```text
[Lista cronologica]
  Inicio real
  Fin real
  Duracion de sangrado
  Duracion hasta siguiente ciclo
  Observaciones
```

### Graficos Y Patrones

```text
[Filtros: 7 dias | ultimo ciclo | 3 ciclos | sintoma | fase]
[Sintomas por dia]
[FC reposo]
[Comparativa por fase]
[Dias con migraña]
[Patrones sugeridos]
[Historico de ciclos]
```

### Perfil Y Configuracion

```text
[Perfil]
[PIN] [Biometria] [Modo oscuro]
[Exportar CSV] [Exportar PDF]
[Consentimiento y disclaimer]
[Borrar todos los datos]
```

## F. Propuesta De Dashboard

Cards principales:

- Fase actual del ciclo: nombre, fuente real/estimada y explicacion breve.
- Dia del ciclo: numero calculado desde el inicio real o estimado.
- Proxima menstruacion estimada: fecha y dias restantes.
- Duracion media del ciclo: calculada con ciclos reales validos.
- Sintoma dominante de la semana: suma de intensidad por sintoma.
- Episodios de taquicardia: conteo semanal.
- Dias con migraña: dias con intensidad mayor que 0.
- Promedio de intensidad: media de sintomas activos.

Graficos:

- Intensidad de sintomas por dia.
- Rueda del ciclo con punto automatico en el dia/fase actual.
- Evolucion de frecuencia cardiaca en reposo.
- Comparativa de intensidad por fase.
- Dias con migraña destacados.
- Historico de ciclos reales.

Filtros:

- Ultimos 7 dias.
- Ultimo ciclo.
- Ultimos 3 ciclos.
- Sintoma concreto.
- Fase del ciclo.

## G. Logica De Calculo Del Ciclo

Datos iniciales:

- Fecha de inicio de ultima menstruacion.
- Duracion media de ciclo.
- Duracion media de sangrado.
- Ciclos reales previos.

Reglas:

- El dia 1 del ciclo es el primer dia de menstruacion real.
- La duracion del ciclo se calcula entre inicios reales consecutivos.
- La media ignora duraciones fuera de rango configurable.
- La proxima menstruacion se estima sumando la media al inicio del ciclo actual.
- La ovulacion se estima aproximadamente 14 dias antes de la proxima menstruacion.
- La ventana ovulatoria se muestra como ovulacion estimada menos 2 dias hasta ovulacion mas 1 dia.
- Si la fecha actual supera la siguiente regla estimada sin registro real, la app avanza ciclos estimados y marca la fuente como `estimated`.
- Cuando se registra un nuevo inicio real, se recalculan fase, duracion media, proxima regla y ventanas futuras.

Pseudocodigo:

```ts
averageCycle = mean(diff(realCycle[i].start, realCycle[i + 1].start))
currentStart = latestRealStartBefore(today)
nextStart = currentStart + averageCycle

while today >= nextStart:
  currentStart = nextStart
  nextStart = currentStart + averageCycle
  source = "estimated"

cycleDay = diff(currentStart, today) + 1
ovulation = nextStart - 14 days
phase =
  cycleDay <= bleedingLength ? menstruation :
  today in ovulationWindow ? ovulation :
  today < ovulationWindow.start ? follicular :
  luteal
```

Implementacion: [src/domain/cycle.ts](./src/domain/cycle.ts).

## H. Componentes UI Necesarios

Componentes incluidos:

- `BottomNav`: navegacion inferior.
- `Card`: tarjetas base.
- `MetricCard`: KPI de dashboard.
- `PhasePill`: fase y fuente real/estimada.
- `MiniCalendar`: calendario mensual coloreado.
- `CalendarLegend`: leyenda de fases.
- `SymptomScale`: selector 0-10 mobile-friendly.
- `ChartCard`, `MiniBarChart`, `MiniLineChart`, `HorizontalComparison`.
- `CycleWheelChart`: rueda visual del ciclo con marcador automatico del dia actual.
- `ScreenHeader`, `ScreenScroll`, `Chip`, `SectionTitle`.

Componentes recomendados para siguiente iteracion:

- Date picker nativo.
- Modal de edicion de menstruacion pasada.
- Selector de etiquetas persistentes.
- Exportador PDF/CSV.
- Repositorio SQLite.
- Bloqueo inicial con PIN/biometria.
- Tema oscuro real.

## I. Flujo De Usuario Principal

1. La usuaria acepta consentimiento informado y configura ciclo inicial.
2. Entra al dashboard y ve fase actual, dia del ciclo y proxima regla estimada.
3. Abre calendario y marca inicio o fin real de menstruacion.
4. La app recalcula el ciclo y diferencia datos reales de predicciones.
5. En registro diario, introduce sintomas con intensidad, hora, comentario y etiquetas.
6. En graficos, filtra por ultimo ciclo o fase y revisa patrones.
7. Si detecta algo relevante, exporta PDF/CSV para consulta medica.
8. Puede bloquear, exportar o borrar todos los datos desde perfil.

## J. Privacidad Y Seguridad

Recomendaciones:

- Local-first: guardar datos sensibles en SQLite local.
- Cifrado: usar base cifrada o cifrado de campos para sintomas, notas y medicacion.
- SecureStore: guardar claves, PIN derivado y flags sensibles, no grandes historiales.
- Biometria: usar `expo-local-authentication` como puerta de acceso, no como unica medida de cifrado.
- Consentimiento explicito: explicar datos recogidos, finalidad, exportacion y borrado.
- Minimizacion: no pedir diagnosticos, DNI ni datos innecesarios.
- Telemetria desactivada por defecto para eventos de salud.
- Sin trackers publicitarios ni SDKs de atribucion con datos de salud.
- Borrado completo: borrar SQLite, claves, cache de exportaciones y backups locales si aplica.
- Exportacion segura: PDF/CSV generados bajo accion de la usuaria, con aviso antes de compartir.
- Seguridad movil: evitar logs de sintomas, backups inseguros y archivos temporales persistentes.
- Legal: si se ofrece en la UE, tratar datos de salud como categoria especial bajo GDPR; si se ofrece en EE. UU., revisar obligaciones de apps de salud y brechas.

Disclaimer recomendado:

```text
Esta app es un diario personal de salud y ofrece informacion orientativa.
No diagnostica, no predice enfermedades y no sustituye el criterio medico.
Consulta con un profesional sanitario si tus sintomas son intensos, nuevos,
persistentes o empeoran. Ante una emergencia, busca atencion urgente.
```

## K. Primer Prototipo De Codigo

El prototipo Expo esta implementado en este workspace.

Archivos clave:

- [App.tsx](./App.tsx): estado principal y navegacion inferior.
- [src/screens/DashboardScreen.tsx](./src/screens/DashboardScreen.tsx): home visual.
- [src/screens/CalendarScreen.tsx](./src/screens/CalendarScreen.tsx): calendario menstrual.
- [src/screens/LogScreen.tsx](./src/screens/LogScreen.tsx): registro diario.
- [src/screens/ChartsScreen.tsx](./src/screens/ChartsScreen.tsx): graficos y patrones.
- [src/components/CycleWheelChart.jsx](./src/components/CycleWheelChart.jsx): rueda del ciclo con punto de fase actual.
- [src/screens/ProfileScreen.tsx](./src/screens/ProfileScreen.tsx): privacidad y exportacion.
- [src/domain/cycle.ts](./src/domain/cycle.ts): calculo flexible de ciclo.
- [src/domain/insights.ts](./src/domain/insights.ts): metricas e insights no diagnosticos.
- [src/data/mockData.ts](./src/data/mockData.ts): datos mock de demo.
- [src/storage/schema.ts](./src/storage/schema.ts): esquema SQLite sugerido.

Comandos:

```bash
npm install
npm run typecheck
npm start
npm run web -- --port 8083
```

Estado verificado:

- `npm install`: completado.
- `npm run typecheck`: completado sin errores.
- Expo Web: activo en `http://127.0.0.1:8083`.
- Metro Expo: activo en `http://127.0.0.1:8082`.

Nota tecnica: `npm audit` informa 4 vulnerabilidades moderadas en dependencias transitivas. No he ejecutado `npm audit fix --force` porque podria introducir cambios mayores de dependencias.

## Fuentes Consultadas

- Office on Women's Health: [Your menstrual cycle](https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle).
- Office on Women's Health: [The menstrual cycle](https://womenshealth.gov/pregnancy/menstrual-cycle).
- FDA: [Device Software Functions Including Mobile Medical Applications](https://www.fda.gov/medical-devices/digital-health-center-excellence/device-software-functions-including-mobile-medical-applications).
- FTC: [Health Breach Notification Rule](https://www.ftc.gov/legal-library/browse/rules/health-breach-notification-rule).
- European Commission: [Special categories of personal data](https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en).
- OWASP MASVS: [MASVS-STORAGE](https://mas.owasp.org/MASVS/05-MASVS-STORAGE/).
- Expo Docs: [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/), [SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore), [LocalAuthentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/).
