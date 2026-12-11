# Organizador de Horarios — Ingeniería Mecatrónica

Aplicación web 100% estática (sin servidor, sin cuentas) para armar el horario de inscripción a partir del PDF oficial de horarios disponibles.

## Funciones
- Catálogo 2027-1 pre-cargado y verificado (162 grupos, 81 asignaturas).
- Validación de cruces de día/hora, materias duplicadas, modalidad (Presencial, Virtual, Mixta, Mediada, Modular) y traslados sin margen.
- Previsualización al pasar el mouse, cambio de grupo en 1 clic y horas personales bloqueadas.
- ✨ Auto-Organizador: genera combinaciones sin cruces según tus preferencias.
- Planes A, B y C.
- 📄 Carga de nuevos PDF (mismo formato institucional) para futuros semestres.

## Cómo guardar tu progreso
La web no tiene usuarios. Todo se guarda en un archivo `.json`:
1. Pulsa **💾 Guardar JSON** para descargar tu catálogo de materias + Planes A/B/C + horas bloqueadas.
2. La próxima vez que abras la web, pulsa **📂 Cargar JSON** (o arrastra el archivo a la página).

## Uso local
Abre `index.html` directamente en el navegador.
