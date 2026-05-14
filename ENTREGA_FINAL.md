# Entrega Final

Proyecto: Diario de Salud Ciclica

Estado: prototipo inicial finalizado.

## Incluido

- Planteamiento completo de producto, UX, arquitectura, datos, privacidad y logica de ciclo en `README.md`.
- Prototipo Expo + React Native + TypeScript.
- Pantallas moviles: inicio/dashboard, calendario, registro diario, graficos y perfil.
- Rueda visual del ciclo en Graficos con punto automatico en el dia/fase actual.
- Logica flexible de ciclo menstrual con datos reales y estimados.
- Datos mock para visualizar menstruacion, migraña, taquicardia, sintomas generales y frecuencia cardiaca.
- Esquema SQLite sugerido.
- Disclaimer medico y avisos no diagnosticos.

## Verificacion

- Dependencias instaladas con `npm install`.
- TypeScript verificado con `npm run typecheck`.
- Resultado: sin errores.
- Servidores Expo/Web detenidos al finalizar.

## Como retomarlo

```bash
npm install
npm run typecheck
npm start
npm run web -- --port 8083
```

## Siguiente iteracion recomendada

- Persistir registros reales en SQLite.
- Implementar bloqueo real con PIN/biometria.
- Añadir edicion completa de ciclos anteriores.
- Generar exportacion PDF/CSV.
- Convertir graficos mock en graficos alimentados por datos persistidos.
- Añadir tests unitarios para calculo de ciclo e insights.
