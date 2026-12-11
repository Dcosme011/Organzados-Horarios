// Dataset oficial verificado (3 pasadas por coordenadas vectoriales, grilla y auditoría visual)
// Fuente: MECA-BTA.pdf — Horarios 2027-1 Ingeniería Mecatrónica
window.DEFAULT_SCHEDULE_DATASET = {
    "id":  "2027-1-meca-bta",
    "label":  "2027-1 • Ingeniería Mecatrónica (MECA-BTA.pdf)",
    "periodo":  "2027-1",
    "programa":  "Ingeniería Mecatrónica",
    "sourceFile":  "MECA-BTA.pdf",
    "pdfCreatedAt":  "2026-12-03",
    "pageCount":  6,
    "isBuiltIn":  true,
    "audit":  {
                  "totalClasses":  162,
                  "uniqueSubjectsByCategory":  81,
                  "uniqueSubjectNames":  80,
                  "anomalies":  [
                                    {
                                        "type":  "no_schedule",
                                        "clase":  "1075",
                                        "asignatura":  "Historia, Arte Y Cultura",
                                        "semestre":  "4",
                                        "page":  3,
                                        "message":  "Clase 1075 (Historia, Arte Y Cultura, Semestre 4, Pág. 3): no tiene horas asignadas en el PDF."
                                    },
                                    {
                                        "type":  "blank_cell_no_dot",
                                        "clase":  "2092",
                                        "asignatura":  "Inteligencia Emocional",
                                        "semestre":  "Electiva Interdisciplinar",
                                        "page":  6,
                                        "message":  "Clase 2092 (Inteligencia Emocional, Pág. 6): celda vacía sin punto \u0027.\u0027 detectada y alineada exactamente por coordenada X."
                                    },
                                    {
                                        "type":  "cross_category_subject",
                                        "clase":  "",
                                        "asignatura":  "Futbol",
                                        "semestre":  "Electiva Deportiva / Electiva Interdisciplinar",
                                        "page":  0,
                                        "message":  "La asignatura \u0027Futbol\u0027 aparece en múltiples categorías (Electiva Deportiva y Electiva Interdisciplinar). El planificador evita inscribirla por duplicado."
                                    }
                                ]
              },
    "classes":  [
                    {
                        "id":  "1604",
                        "clase":  "1604",
                        "semestre":  "1",
                        "asignatura":  "Precalculo",
                        "subjectKey":  "1::precalculo",
                        "subjectNameNorm":  "precalculo",
                        "modalidad":  "Mixta",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "01..03"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  1,
                                             "end":  3,
                                             "raw":  "01..03",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 01:00–03:00, modalidad Mixta). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1365",
                        "clase":  "1365",
                        "semestre":  "1",
                        "asignatura":  "Diseño Y Modelado Asisitdo Por",
                        "subjectKey":  "1::diseno y modelado asisitdo por",
                        "subjectNameNorm":  "diseno y modelado asisitdo por",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2112",
                        "clase":  "2112",
                        "semestre":  "1",
                        "asignatura":  "Introduccion a la Ingenieria",
                        "subjectKey":  "1::introduccion a la ingenieria",
                        "subjectNameNorm":  "introduccion a la ingenieria",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  "11..13",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2113",
                        "clase":  "2113",
                        "semestre":  "1",
                        "asignatura":  "Introduccion a la Ingenieria",
                        "subjectKey":  "1::introduccion a la ingenieria",
                        "subjectNameNorm":  "introduccion a la ingenieria",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1159",
                        "clase":  "1159",
                        "semestre":  "1",
                        "asignatura":  "Quimica General",
                        "subjectKey":  "1::quimica general",
                        "subjectNameNorm":  "quimica general",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "11..13",
                                        "Jue":  "10..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1160",
                        "clase":  "1160",
                        "semestre":  "1",
                        "asignatura":  "Quimica General",
                        "subjectKey":  "1::quimica general",
                        "subjectNameNorm":  "quimica general",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "20..22",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1050",
                        "clase":  "1050",
                        "semestre":  "1",
                        "asignatura":  "Filosofia Uniagrarista",
                        "subjectKey":  "1::filosofia uniagrarista",
                        "subjectNameNorm":  "filosofia uniagrarista",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "01..03"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  1,
                                             "end":  3,
                                             "raw":  "01..03",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 01:00–03:00, modalidad Virtual). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1051",
                        "clase":  "1051",
                        "semestre":  "1",
                        "asignatura":  "Filosofia Uniagrarista",
                        "subjectKey":  "1::filosofia uniagrarista",
                        "subjectNameNorm":  "filosofia uniagrarista",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "03..05"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  3,
                                             "end":  5,
                                             "raw":  "03..05",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 03:00–05:00, modalidad Virtual). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1052",
                        "clase":  "1052",
                        "semestre":  "1",
                        "asignatura":  "Filosofia Uniagrarista",
                        "subjectKey":  "1::filosofia uniagrarista",
                        "subjectNameNorm":  "filosofia uniagrarista",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "05..07"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  5,
                                             "end":  7,
                                             "raw":  "05..07",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 05:00–07:00, modalidad Virtual). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1063",
                        "clase":  "1063",
                        "semestre":  "1",
                        "asignatura":  "Comunicacion",
                        "subjectKey":  "1::comunicacion",
                        "subjectNameNorm":  "comunicacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1334",
                        "clase":  "1334",
                        "semestre":  "2",
                        "asignatura":  "Algebra Lineal",
                        "subjectKey":  "2::algebra lineal",
                        "subjectNameNorm":  "algebra lineal",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "10..13",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1335",
                        "clase":  "1335",
                        "semestre":  "2",
                        "asignatura":  "Algebra Lineal",
                        "subjectKey":  "2::algebra lineal",
                        "subjectNameNorm":  "algebra lineal",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "10..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1336",
                        "clase":  "1336",
                        "semestre":  "2",
                        "asignatura":  "Algebra Lineal",
                        "subjectKey":  "2::algebra lineal",
                        "subjectNameNorm":  "algebra lineal",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1530",
                        "clase":  "1530",
                        "semestre":  "2",
                        "asignatura":  "Calculo Diferencial",
                        "subjectKey":  "2::calculo diferencial",
                        "subjectNameNorm":  "calculo diferencial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "07..10",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1531",
                        "clase":  "1531",
                        "semestre":  "2",
                        "asignatura":  "Calculo Diferencial",
                        "subjectKey":  "2::calculo diferencial",
                        "subjectNameNorm":  "calculo diferencial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..17",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1532",
                        "clase":  "1532",
                        "semestre":  "2",
                        "asignatura":  "Calculo Diferencial",
                        "subjectKey":  "2::calculo diferencial",
                        "subjectNameNorm":  "calculo diferencial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..21",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1193",
                        "clase":  "1193",
                        "semestre":  "2",
                        "asignatura":  "Fisica Mecanica",
                        "subjectKey":  "2::fisica mecanica",
                        "subjectNameNorm":  "fisica mecanica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "07..10",
                                        "Mie":  ".",
                                        "Jue":  "09..11",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1194",
                        "clase":  "1194",
                        "semestre":  "2",
                        "asignatura":  "Fisica Mecanica",
                        "subjectKey":  "2::fisica mecanica",
                        "subjectNameNorm":  "fisica mecanica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1731",
                        "clase":  "1731",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1732",
                        "clase":  "1732",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "11..13",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1733",
                        "clase":  "1733",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1734",
                        "clase":  "1734",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "07..09",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  7,
                                             "end":  9,
                                             "raw":  "07..09",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1735",
                        "clase":  "1735",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "09..11",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1736",
                        "clase":  "1736",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..16",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1737",
                        "clase":  "1737",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "11..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1738",
                        "clase":  "1738",
                        "semestre":  "2",
                        "asignatura":  "Sostenibilidad Ambiental",
                        "subjectKey":  "2::sostenibilidad ambiental",
                        "subjectNameNorm":  "sostenibilidad ambiental",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "20..22",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1032",
                        "clase":  "1032",
                        "semestre":  "2",
                        "asignatura":  "Humanismo Y Paz",
                        "subjectKey":  "2::humanismo y paz",
                        "subjectNameNorm":  "humanismo y paz",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "13..16"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  13,
                                             "end":  16,
                                             "raw":  "13..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1033",
                        "clase":  "1033",
                        "semestre":  "2",
                        "asignatura":  "Humanismo Y Paz",
                        "subjectKey":  "2::humanismo y paz",
                        "subjectNameNorm":  "humanismo y paz",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "16..19"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  16,
                                             "end":  19,
                                             "raw":  "16..19",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1034",
                        "clase":  "1034",
                        "semestre":  "2",
                        "asignatura":  "Humanismo Y Paz",
                        "subjectKey":  "2::humanismo y paz",
                        "subjectNameNorm":  "humanismo y paz",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "19..22"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  19,
                                             "end":  22,
                                             "raw":  "19..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2042",
                        "clase":  "2042",
                        "semestre":  "2",
                        "asignatura":  "Ingles 1",
                        "subjectKey":  "2::ingles 1",
                        "subjectNameNorm":  "ingles 1",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  "07..09",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "09..11",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  7,
                                             "end":  9,
                                             "raw":  "07..09",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2043",
                        "clase":  "2043",
                        "semestre":  "2",
                        "asignatura":  "Ingles 1",
                        "subjectKey":  "2::ingles 1",
                        "subjectNameNorm":  "ingles 1",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  1,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "11..15"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  11,
                                             "end":  15,
                                             "raw":  "11..15",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1582",
                        "clase":  "1582",
                        "semestre":  "3",
                        "asignatura":  "Calculo Integral",
                        "subjectKey":  "3::calculo integral",
                        "subjectNameNorm":  "calculo integral",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "07..10",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1583",
                        "clase":  "1583",
                        "semestre":  "3",
                        "asignatura":  "Calculo Integral",
                        "subjectKey":  "3::calculo integral",
                        "subjectNameNorm":  "calculo integral",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..17",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1584",
                        "clase":  "1584",
                        "semestre":  "3",
                        "asignatura":  "Calculo Integral",
                        "subjectKey":  "3::calculo integral",
                        "subjectNameNorm":  "calculo integral",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1585",
                        "clase":  "1585",
                        "semestre":  "3",
                        "asignatura":  "Calculo Integral",
                        "subjectKey":  "3::calculo integral",
                        "subjectNameNorm":  "calculo integral",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1713",
                        "clase":  "1713",
                        "semestre":  "3",
                        "asignatura":  "Probabilidad Y Estadistica",
                        "subjectKey":  "3::probabilidad y estadistica",
                        "subjectNameNorm":  "probabilidad y estadistica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "11..13",
                                        "Mie":  "10..13",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1714",
                        "clase":  "1714",
                        "semestre":  "3",
                        "asignatura":  "Probabilidad Y Estadistica",
                        "subjectKey":  "3::probabilidad y estadistica",
                        "subjectNameNorm":  "probabilidad y estadistica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "20..22",
                                        "Jue":  ".",
                                        "Vie":  "18..21",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1199",
                        "clase":  "1199",
                        "semestre":  "3",
                        "asignatura":  "Algoritmos Y Programacion",
                        "subjectKey":  "3::algoritmos y programacion",
                        "subjectNameNorm":  "algoritmos y programacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1200",
                        "clase":  "1200",
                        "semestre":  "3",
                        "asignatura":  "Algoritmos Y Programacion",
                        "subjectKey":  "3::algoritmos y programacion",
                        "subjectNameNorm":  "algoritmos y programacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "14..16",
                                        "Mar":  "15..18",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  15,
                                             "end":  18,
                                             "raw":  "15..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1196",
                        "clase":  "1196",
                        "semestre":  "3",
                        "asignatura":  "Circuitos Electricos",
                        "subjectKey":  "3::circuitos electricos",
                        "subjectNameNorm":  "circuitos electricos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "10..13",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "07..10",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1198",
                        "clase":  "1198",
                        "semestre":  "3",
                        "asignatura":  "Circuitos Electricos",
                        "subjectKey":  "3::circuitos electricos",
                        "subjectNameNorm":  "circuitos electricos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..21",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1106",
                        "clase":  "1106",
                        "semestre":  "3",
                        "asignatura":  "Emprendimiento E Innovacion",
                        "subjectKey":  "3::emprendimiento e innovacion",
                        "subjectNameNorm":  "emprendimiento e innovacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1107",
                        "clase":  "1107",
                        "semestre":  "3",
                        "asignatura":  "Emprendimiento E Innovacion",
                        "subjectKey":  "3::emprendimiento e innovacion",
                        "subjectNameNorm":  "emprendimiento e innovacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..20",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1108",
                        "clase":  "1108",
                        "semestre":  "3",
                        "asignatura":  "Emprendimiento E Innovacion",
                        "subjectKey":  "3::emprendimiento e innovacion",
                        "subjectNameNorm":  "emprendimiento e innovacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "11..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1109",
                        "clase":  "1109",
                        "semestre":  "3",
                        "asignatura":  "Emprendimiento E Innovacion",
                        "subjectKey":  "3::emprendimiento e innovacion",
                        "subjectNameNorm":  "emprendimiento e innovacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "07..09",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  7,
                                             "end":  9,
                                             "raw":  "07..09",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2044",
                        "clase":  "2044",
                        "semestre":  "3",
                        "asignatura":  "Ingles 2",
                        "subjectKey":  "3::ingles 2",
                        "subjectNameNorm":  "ingles 2",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "14..18"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  14,
                                             "end":  18,
                                             "raw":  "14..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1597",
                        "clase":  "1597",
                        "semestre":  "4",
                        "asignatura":  "Ecuaciones Diferenciales",
                        "subjectKey":  "4::ecuaciones diferenciales",
                        "subjectNameNorm":  "ecuaciones diferenciales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "18..21",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1598",
                        "clase":  "1598",
                        "semestre":  "4",
                        "asignatura":  "Ecuaciones Diferenciales",
                        "subjectKey":  "4::ecuaciones diferenciales",
                        "subjectNameNorm":  "ecuaciones diferenciales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "14..17",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1599",
                        "clase":  "1599",
                        "semestre":  "4",
                        "asignatura":  "Ecuaciones Diferenciales",
                        "subjectKey":  "4::ecuaciones diferenciales",
                        "subjectNameNorm":  "ecuaciones diferenciales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1600",
                        "clase":  "1600",
                        "semestre":  "4",
                        "asignatura":  "Ecuaciones Diferenciales",
                        "subjectKey":  "4::ecuaciones diferenciales",
                        "subjectNameNorm":  "ecuaciones diferenciales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "07..10",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1601",
                        "clase":  "1601",
                        "semestre":  "4",
                        "asignatura":  "Ecuaciones Diferenciales",
                        "subjectKey":  "4::ecuaciones diferenciales",
                        "subjectNameNorm":  "ecuaciones diferenciales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "10..13",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1189",
                        "clase":  "1189",
                        "semestre":  "4",
                        "asignatura":  "Fisica Electrica Y Magnetica",
                        "subjectKey":  "4::fisica electrica y magnetica",
                        "subjectNameNorm":  "fisica electrica y magnetica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "16..18",
                                        "Jue":  ".",
                                        "Vie":  "07..10",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1190",
                        "clase":  "1190",
                        "semestre":  "4",
                        "asignatura":  "Fisica Electrica Y Magnetica",
                        "subjectKey":  "4::fisica electrica y magnetica",
                        "subjectNameNorm":  "fisica electrica y magnetica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..20",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1203",
                        "clase":  "1203",
                        "semestre":  "4",
                        "asignatura":  "Electronica Analoga",
                        "subjectKey":  "4::electronica analoga",
                        "subjectNameNorm":  "electronica analoga",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "10..13",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "10..13",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1204",
                        "clase":  "1204",
                        "semestre":  "4",
                        "asignatura":  "Electronica Analoga",
                        "subjectKey":  "4::electronica analoga",
                        "subjectNameNorm":  "electronica analoga",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..21",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1205",
                        "clase":  "1205",
                        "semestre":  "4",
                        "asignatura":  "Materiales Para Ingenieria",
                        "subjectKey":  "4::materiales para ingenieria",
                        "subjectNameNorm":  "materiales para ingenieria",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  "10..13",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1207",
                        "clase":  "1207",
                        "semestre":  "4",
                        "asignatura":  "Materiales Para Ingenieria",
                        "subjectKey":  "4::materiales para ingenieria",
                        "subjectNameNorm":  "materiales para ingenieria",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "20..22",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1024",
                        "clase":  "1024",
                        "semestre":  "4",
                        "asignatura":  "Desarrollo Regional- Ruralidad",
                        "subjectKey":  "4::desarrollo regional- ruralidad",
                        "subjectNameNorm":  "desarrollo regional- ruralidad",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "07..09"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  7,
                                             "end":  9,
                                             "raw":  "07..09",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1025",
                        "clase":  "1025",
                        "semestre":  "4",
                        "asignatura":  "Desarrollo Regional- Ruralidad",
                        "subjectKey":  "4::desarrollo regional- ruralidad",
                        "subjectNameNorm":  "desarrollo regional- ruralidad",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "09..11"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1026",
                        "clase":  "1026",
                        "semestre":  "4",
                        "asignatura":  "Desarrollo Regional- Ruralidad",
                        "subjectKey":  "4::desarrollo regional- ruralidad",
                        "subjectNameNorm":  "desarrollo regional- ruralidad",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "11..13"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1003",
                        "clase":  "1003",
                        "semestre":  "4",
                        "asignatura":  "Introduc. A La Investigacion",
                        "subjectKey":  "4::introduc. a la investigacion",
                        "subjectNameNorm":  "introduc. a la investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "14..16",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1004",
                        "clase":  "1004",
                        "semestre":  "4",
                        "asignatura":  "Introduc. A La Investigacion",
                        "subjectKey":  "4::introduc. a la investigacion",
                        "subjectNameNorm":  "introduc. a la investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  2,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1072",
                        "clase":  "1072",
                        "semestre":  "4",
                        "asignatura":  "Historia, Arte Y Cultura",
                        "subjectKey":  "4::historia, arte y cultura",
                        "subjectNameNorm":  "historia, arte y cultura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1073",
                        "clase":  "1073",
                        "semestre":  "4",
                        "asignatura":  "Historia, Arte Y Cultura",
                        "subjectKey":  "4::historia, arte y cultura",
                        "subjectNameNorm":  "historia, arte y cultura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "11..13",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1074",
                        "clase":  "1074",
                        "semestre":  "4",
                        "asignatura":  "Historia, Arte Y Cultura",
                        "subjectKey":  "4::historia, arte y cultura",
                        "subjectNameNorm":  "historia, arte y cultura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "14..16",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1075",
                        "clase":  "1075",
                        "semestre":  "4",
                        "asignatura":  "Historia, Arte Y Cultura",
                        "subjectKey":  "4::historia, arte y cultura",
                        "subjectNameNorm":  "historia, arte y cultura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [

                                     ],
                        "totalHours":  0,
                        "hasSchedule":  false,
                        "warnings":  [
                                         "Sin horario asignado en el PDF oficial (todas las celdas de día aparecen con \u0027.\u0027)."
                                     ]
                    },
                    {
                        "id":  "1076",
                        "clase":  "1076",
                        "semestre":  "4",
                        "asignatura":  "Historia, Arte Y Cultura",
                        "subjectKey":  "4::historia, arte y cultura",
                        "subjectNameNorm":  "historia, arte y cultura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..20",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2045",
                        "clase":  "2045",
                        "semestre":  "4",
                        "asignatura":  "Ingles 3",
                        "subjectKey":  "4::ingles 3",
                        "subjectNameNorm":  "ingles 3",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "12..16"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  12,
                                             "end":  16,
                                             "raw":  "12..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1588",
                        "clase":  "1588",
                        "semestre":  "5",
                        "asignatura":  "Calculo Vectorial",
                        "subjectKey":  "5::calculo vectorial",
                        "subjectNameNorm":  "calculo vectorial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..21",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1589",
                        "clase":  "1589",
                        "semestre":  "5",
                        "asignatura":  "Calculo Vectorial",
                        "subjectKey":  "5::calculo vectorial",
                        "subjectNameNorm":  "calculo vectorial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "14..17",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1208",
                        "clase":  "1208",
                        "semestre":  "5",
                        "asignatura":  "Electronica Digital",
                        "subjectKey":  "5::electronica digital",
                        "subjectNameNorm":  "electronica digital",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "11..13",
                                        "Mar":  ".",
                                        "Mie":  "10..13",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1229",
                        "clase":  "1229",
                        "semestre":  "5",
                        "asignatura":  "Electronica Digital",
                        "subjectKey":  "5::electronica digital",
                        "subjectNameNorm":  "electronica digital",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  "20..22",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1230",
                        "clase":  "1230",
                        "semestre":  "5",
                        "asignatura":  "Sensores Y Actuadores Industri",
                        "subjectKey":  "5::sensores y actuadores industri",
                        "subjectNameNorm":  "sensores y actuadores industri",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "15..18",
                                        "Mar":  "15..18",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  15,
                                             "end":  18,
                                             "raw":  "15..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  15,
                                             "end":  18,
                                             "raw":  "15..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1231",
                        "clase":  "1231",
                        "semestre":  "5",
                        "asignatura":  "Sensores Y Actuadores Industri",
                        "subjectKey":  "5::sensores y actuadores industri",
                        "subjectNameNorm":  "sensores y actuadores industri",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1339",
                        "clase":  "1339",
                        "semestre":  "5",
                        "asignatura":  "Mecanica De Fluidos",
                        "subjectKey":  "5::mecanica de fluidos",
                        "subjectNameNorm":  "mecanica de fluidos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "10..12",
                                        "Jue":  "13..16",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  10,
                                             "end":  12,
                                             "raw":  "10..12",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  13,
                                             "end":  16,
                                             "raw":  "13..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1340",
                        "clase":  "1340",
                        "semestre":  "5",
                        "asignatura":  "Mecanica De Fluidos",
                        "subjectKey":  "5::mecanica de fluidos",
                        "subjectNameNorm":  "mecanica de fluidos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..20",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1883",
                        "clase":  "1883",
                        "semestre":  "5",
                        "asignatura":  "Mecanica De Fluidos",
                        "subjectKey":  "5::mecanica de fluidos",
                        "subjectNameNorm":  "mecanica de fluidos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "18..21",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..20",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2072",
                        "clase":  "2072",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2073",
                        "clase":  "2073",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "07..10",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2074",
                        "clase":  "2074",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "14..17",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2075",
                        "clase":  "2075",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "14..17",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2076",
                        "clase":  "2076",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2077",
                        "clase":  "2077",
                        "semestre":  "5",
                        "asignatura":  "Economia Para Ingenieros",
                        "subjectKey":  "5::economia para ingenieros",
                        "subjectNameNorm":  "economia para ingenieros",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1232",
                        "clase":  "1232",
                        "semestre":  "6",
                        "asignatura":  "Microprocesadores Y Sistemas",
                        "subjectKey":  "6::microprocesadores y sistemas",
                        "subjectNameNorm":  "microprocesadores y sistemas",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "07..10",
                                        "Mar":  ".",
                                        "Mie":  "14..16",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1233",
                        "clase":  "1233",
                        "semestre":  "6",
                        "asignatura":  "Microprocesadores Y Sistemas",
                        "subjectKey":  "6::microprocesadores y sistemas",
                        "subjectNameNorm":  "microprocesadores y sistemas",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1243",
                        "clase":  "1243",
                        "semestre":  "6",
                        "asignatura":  "Sistemas Dinamicos",
                        "subjectKey":  "6::sistemas dinamicos",
                        "subjectNameNorm":  "sistemas dinamicos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..21",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1234",
                        "clase":  "1234",
                        "semestre":  "6",
                        "asignatura":  "Electro Neumatica",
                        "subjectKey":  "6::electro neumatica",
                        "subjectNameNorm":  "electro neumatica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "10..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1235",
                        "clase":  "1235",
                        "semestre":  "6",
                        "asignatura":  "Electro Neumatica",
                        "subjectKey":  "6::electro neumatica",
                        "subjectNameNorm":  "electro neumatica",
                        "modalidad":  "Mixta",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1236",
                        "clase":  "1236",
                        "semestre":  "6",
                        "asignatura":  "Estatica",
                        "subjectKey":  "6::estatica",
                        "subjectNameNorm":  "estatica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1007",
                        "clase":  "1007",
                        "semestre":  "6",
                        "asignatura":  "Metodolog. De La Investigacion",
                        "subjectKey":  "6::metodolog. de la investigacion",
                        "subjectNameNorm":  "metodolog. de la investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..16",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1008",
                        "clase":  "1008",
                        "semestre":  "6",
                        "asignatura":  "Metodolog. De La Investigacion",
                        "subjectKey":  "6::metodolog. de la investigacion",
                        "subjectNameNorm":  "metodolog. de la investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..20",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2137",
                        "clase":  "2137",
                        "semestre":  "6",
                        "asignatura":  "Termodinamica",
                        "subjectKey":  "6::termodinamica",
                        "subjectNameNorm":  "termodinamica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "09..11",
                                        "Mie":  ".",
                                        "Jue":  "10..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2138",
                        "clase":  "2138",
                        "semestre":  "6",
                        "asignatura":  "Termodinamica",
                        "subjectKey":  "6::termodinamica",
                        "subjectNameNorm":  "termodinamica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  3,
                        "rawDays":  {
                                        "Lun":  "14..16",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "14..17",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2139",
                        "clase":  "2139",
                        "semestre":  "6",
                        "asignatura":  "Termodinamica",
                        "subjectKey":  "6::termodinamica",
                        "subjectNameNorm":  "termodinamica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  "18..21",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2140",
                        "clase":  "2140",
                        "semestre":  "6",
                        "asignatura":  "Termodinamica",
                        "subjectKey":  "6::termodinamica",
                        "subjectNameNorm":  "termodinamica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "20..22",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1244",
                        "clase":  "1244",
                        "semestre":  "7",
                        "asignatura":  "Program. Orientada A Objetos",
                        "subjectKey":  "7::program. orientada a objetos",
                        "subjectNameNorm":  "program. orientada a objetos",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  6,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1247",
                        "clase":  "1247",
                        "semestre":  "7",
                        "asignatura":  "Señales Y Sistemas",
                        "subjectKey":  "7::senales y sistemas",
                        "subjectNameNorm":  "senales y sistemas",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..21",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1248",
                        "clase":  "1248",
                        "semestre":  "7",
                        "asignatura":  "Señales Y Sistemas",
                        "subjectKey":  "7::senales y sistemas",
                        "subjectNameNorm":  "senales y sistemas",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "16..18",
                                        "Mie":  "15..18",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  15,
                                             "end":  18,
                                             "raw":  "15..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1245",
                        "clase":  "1245",
                        "semestre":  "7",
                        "asignatura":  "Resistencia De Materiales",
                        "subjectKey":  "7::resistencia de materiales",
                        "subjectNameNorm":  "resistencia de materiales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "16..18",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1246",
                        "clase":  "1246",
                        "semestre":  "7",
                        "asignatura":  "Resistencia De Materiales",
                        "subjectKey":  "7::resistencia de materiales",
                        "subjectNameNorm":  "resistencia de materiales",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "20..22",
                                        "Sab":  "14..16",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1011",
                        "clase":  "1011",
                        "semestre":  "7",
                        "asignatura":  "Seminario De Investigacion",
                        "subjectKey":  "7::seminario de investigacion",
                        "subjectNameNorm":  "seminario de investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "14..16",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1012",
                        "clase":  "1012",
                        "semestre":  "7",
                        "asignatura":  "Seminario De Investigacion",
                        "subjectKey":  "7::seminario de investigacion",
                        "subjectNameNorm":  "seminario de investigacion",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..20",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1351",
                        "clase":  "1351",
                        "semestre":  "7",
                        "asignatura":  "Form. Y Evaluacion De Proyecto",
                        "subjectKey":  "7::form. y evaluacion de proyecto",
                        "subjectNameNorm":  "form. y evaluacion de proyecto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "14..17",
                                        "Mie":  "16..18",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1352",
                        "clase":  "1352",
                        "semestre":  "7",
                        "asignatura":  "Form. Y Evaluacion De Proyecto",
                        "subjectKey":  "7::form. y evaluacion de proyecto",
                        "subjectNameNorm":  "form. y evaluacion de proyecto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..21",
                                        "Mie":  ".",
                                        "Jue":  "20..22",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2125",
                        "clase":  "2125",
                        "semestre":  "7",
                        "asignatura":  "Form. Y Evaluacion De Proyecto",
                        "subjectKey":  "7::form. y evaluacion de proyecto",
                        "subjectNameNorm":  "form. y evaluacion de proyecto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "09..11",
                                        "Mie":  ".",
                                        "Jue":  "10..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2126",
                        "clase":  "2126",
                        "semestre":  "7",
                        "asignatura":  "Form. Y Evaluacion De Proyecto",
                        "subjectKey":  "7::form. y evaluacion de proyecto",
                        "subjectNameNorm":  "form. y evaluacion de proyecto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1312",
                        "clase":  "1312",
                        "semestre":  "8",
                        "asignatura":  "Sistemas Inteligentes Int. Art",
                        "subjectKey":  "8::sistemas inteligentes int. art",
                        "subjectNameNorm":  "sistemas inteligentes int. art",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1316",
                        "clase":  "1316",
                        "semestre":  "8",
                        "asignatura":  "Maquinas Electricas",
                        "subjectKey":  "8::maquinas electricas",
                        "subjectNameNorm":  "maquinas electricas",
                        "modalidad":  "Mixta",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "20..22",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1310",
                        "clase":  "1310",
                        "semestre":  "8",
                        "asignatura":  "Sistemas De Control Analogo",
                        "subjectKey":  "8::sistemas de control analogo",
                        "subjectNameNorm":  "sistemas de control analogo",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  "15..18",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  15,
                                             "end":  18,
                                             "raw":  "15..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1311",
                        "clase":  "1311",
                        "semestre":  "8",
                        "asignatura":  "Sistemas De Control Analogo",
                        "subjectKey":  "8::sistemas de control analogo",
                        "subjectNameNorm":  "sistemas de control analogo",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "18..21",
                                        "Mar":  "20..22",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1315",
                        "clase":  "1315",
                        "semestre":  "8",
                        "asignatura":  "Procesos De Manufactura",
                        "subjectKey":  "8::procesos de manufactura",
                        "subjectNameNorm":  "procesos de manufactura",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  "18..20",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1324",
                        "clase":  "1324",
                        "semestre":  "8",
                        "asignatura":  "Dinamica",
                        "subjectKey":  "8::dinamica",
                        "subjectNameNorm":  "dinamica",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1327",
                        "clase":  "1327",
                        "semestre":  "9",
                        "asignatura":  "Sistemas De Control Digital",
                        "subjectKey":  "9::sistemas de control digital",
                        "subjectNameNorm":  "sistemas de control digital",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..21",
                                        "Jue":  "20..22",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1326",
                        "clase":  "1326",
                        "semestre":  "9",
                        "asignatura":  "Automatiz. Procesos De Manufac",
                        "subjectKey":  "9::automatiz. procesos de manufac",
                        "subjectNameNorm":  "automatiz. procesos de manufac",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "18..21",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..12",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  12,
                                             "raw":  "10..12",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1330",
                        "clase":  "1330",
                        "semestre":  "9",
                        "asignatura":  "Diseño De Maquinas",
                        "subjectKey":  "9::diseno de maquinas",
                        "subjectNameNorm":  "diseno de maquinas",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..20",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1355",
                        "clase":  "1355",
                        "semestre":  "10",
                        "asignatura":  "Robotica Aplicada",
                        "subjectKey":  "10::robotica aplicada",
                        "subjectNameNorm":  "robotica aplicada",
                        "modalidad":  "Mixta",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "10..13",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  10,
                                             "end":  13,
                                             "raw":  "10..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1353",
                        "clase":  "1353",
                        "semestre":  "10",
                        "asignatura":  "Diseño Mecatronico",
                        "subjectKey":  "10::diseno mecatronico",
                        "subjectNameNorm":  "diseno mecatronico",
                        "modalidad":  "Mixta",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  5,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2106",
                        "clase":  "2106",
                        "semestre":  "10",
                        "asignatura":  "Opcion De Grado",
                        "subjectKey":  "10::opcion de grado",
                        "subjectNameNorm":  "opcion de grado",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  "07..10",
                                        "Mar":  "16..18",
                                        "Mie":  ".",
                                        "Jue":  "06..09",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  6,
                                             "end":  9,
                                             "raw":  "06..09",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  8,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1357",
                        "clase":  "1357",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Agricultura De Precision 2",
                        "subjectKey":  "electiva de profundizacion::agricultura de precision 2",
                        "subjectNameNorm":  "agricultura de precision 2",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..21",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1350",
                        "clase":  "1350",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Energias Alternativas 1",
                        "subjectKey":  "electiva de profundizacion::energias alternativas 1",
                        "subjectNameNorm":  "energias alternativas 1",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "14..17",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  14,
                                             "end":  17,
                                             "raw":  "14..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1360",
                        "clase":  "1360",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Nanobiotecnologia 2",
                        "subjectKey":  "electiva de profundizacion::nanobiotecnologia 2",
                        "subjectNameNorm":  "nanobiotecnologia 2",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  "07..10",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  10,
                                             "raw":  "07..10",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1349",
                        "clase":  "1349",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Telecomunicaciones 2",
                        "subjectKey":  "electiva de profundizacion::telecomunicaciones 2",
                        "subjectNameNorm":  "telecomunicaciones 2",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..21",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  21,
                                             "raw":  "18..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  3,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2147",
                        "clase":  "2147",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Modelos Matematicos Aplicados",
                        "subjectKey":  "electiva de profundizacion::modelos matematicos aplicados",
                        "subjectNameNorm":  "modelos matematicos aplicados",
                        "modalidad":  "Modular",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..22",
                                        "Sab":  "07..15",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  22,
                                             "raw":  "18..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  15,
                                             "raw":  "07..15",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  12,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2148",
                        "clase":  "2148",
                        "semestre":  "Electiva de Profundizacion",
                        "asignatura":  "Herramientas Estadisticas Para Dis.",
                        "subjectKey":  "electiva de profundizacion::herramientas estadisticas para dis.",
                        "subjectNameNorm":  "herramientas estadisticas para dis.",
                        "modalidad":  "Modular",
                        "equiv":  "",
                        "page":  4,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..22",
                                        "Sab":  "07..15",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  22,
                                             "raw":  "18..22",
                                             "isEarlyMorning":  false
                                         },
                                         {
                                             "day":  "Sab",
                                             "dayIndex":  5,
                                             "start":  7,
                                             "end":  15,
                                             "raw":  "07..15",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  12,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1124",
                        "clase":  "1124",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Voleibol",
                        "subjectKey":  "electiva deportiva::voleibol",
                        "subjectNameNorm":  "voleibol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "14..16",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1125",
                        "clase":  "1125",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Voleibol",
                        "subjectKey":  "electiva deportiva::voleibol",
                        "subjectNameNorm":  "voleibol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "11..13",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1120",
                        "clase":  "1120",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Baloncesto",
                        "subjectKey":  "electiva deportiva::baloncesto",
                        "subjectNameNorm":  "baloncesto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1121",
                        "clase":  "1121",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Baloncesto",
                        "subjectKey":  "electiva deportiva::baloncesto",
                        "subjectNameNorm":  "baloncesto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "14..16",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1134",
                        "clase":  "1134",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Yoga",
                        "subjectKey":  "electiva deportiva::yoga",
                        "subjectNameNorm":  "yoga",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "11..13",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1135",
                        "clase":  "1135",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Yoga",
                        "subjectKey":  "electiva deportiva::yoga",
                        "subjectNameNorm":  "yoga",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "11..13",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1116",
                        "clase":  "1116",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Futbol",
                        "subjectKey":  "electiva deportiva::futbol",
                        "subjectNameNorm":  "futbol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..16",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Esta asignatura también se oferta en otra categoría: Electiva Deportiva / Electiva Interdisciplinar."
                                     ]
                    },
                    {
                        "id":  "1117",
                        "clase":  "1117",
                        "semestre":  "Electiva Deportiva",
                        "asignatura":  "Futbol",
                        "subjectKey":  "electiva deportiva::futbol",
                        "subjectNameNorm":  "futbol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "14..16",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Esta asignatura también se oferta en otra categoría: Electiva Deportiva / Electiva Interdisciplinar."
                                     ]
                    },
                    {
                        "id":  "1141",
                        "clase":  "1141",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Fotografia",
                        "subjectKey":  "electiva artistica::fotografia",
                        "subjectNameNorm":  "fotografia",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "16..18",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1142",
                        "clase":  "1142",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Fotografia",
                        "subjectKey":  "electiva artistica::fotografia",
                        "subjectNameNorm":  "fotografia",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "18..20",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1143",
                        "clase":  "1143",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Fotografia",
                        "subjectKey":  "electiva artistica::fotografia",
                        "subjectNameNorm":  "fotografia",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  "18..20",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1128",
                        "clase":  "1128",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Diseño Podcast Y Contenido Int",
                        "subjectKey":  "electiva artistica::diseno podcast y contenido int",
                        "subjectNameNorm":  "diseno podcast y contenido int",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1129",
                        "clase":  "1129",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Diseño Podcast Y Contenido Int",
                        "subjectKey":  "electiva artistica::diseno podcast y contenido int",
                        "subjectNameNorm":  "diseno podcast y contenido int",
                        "modalidad":  "Mediada",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "18..20",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1043",
                        "clase":  "1043",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Artes Y Narrativa",
                        "subjectKey":  "electiva artistica::artes y narrativa",
                        "subjectNameNorm":  "artes y narrativa",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "16..18",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1044",
                        "clase":  "1044",
                        "semestre":  "Electiva Artistica",
                        "asignatura":  "Artes Y Narrativa",
                        "subjectKey":  "electiva artistica::artes y narrativa",
                        "subjectNameNorm":  "artes y narrativa",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..20",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1195",
                        "clase":  "1195",
                        "semestre":  "Electiva en Ingenieria",
                        "asignatura":  "Habilidades Informaticas Ing.",
                        "subjectKey":  "electiva en ingenieria::habilidades informaticas ing.",
                        "subjectNameNorm":  "habilidades informaticas ing.",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "20..22",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1297",
                        "clase":  "1297",
                        "semestre":  "Electiva en Ingenieria",
                        "asignatura":  "Innovacion Rural Para Ingenie.",
                        "subjectKey":  "electiva en ingenieria::innovacion rural para ingenie.",
                        "subjectNameNorm":  "innovacion rural para ingenie.",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "10..12",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  10,
                                             "end":  12,
                                             "raw":  "10..12",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1298",
                        "clase":  "1298",
                        "semestre":  "Electiva en Ingenieria",
                        "asignatura":  "Innovacion Rural Para Ingenie.",
                        "subjectKey":  "electiva en ingenieria::innovacion rural para ingenie.",
                        "subjectNameNorm":  "innovacion rural para ingenie.",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "18..20",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1201",
                        "clase":  "1201",
                        "semestre":  "Electiva en Ingenieria",
                        "asignatura":  "Minas Y Energia",
                        "subjectKey":  "electiva en ingenieria::minas y energia",
                        "subjectNameNorm":  "minas y energia",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "16..18",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1202",
                        "clase":  "1202",
                        "semestre":  "Electiva en Ingenieria",
                        "asignatura":  "Minas Y Energia",
                        "subjectKey":  "electiva en ingenieria::minas y energia",
                        "subjectNameNorm":  "minas y energia",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1294",
                        "clase":  "1294",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Contabilidad Gerencial",
                        "subjectKey":  "electiva interdisciplinar::contabilidad gerencial",
                        "subjectNameNorm":  "contabilidad gerencial",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  "20..22",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  20,
                                             "end":  22,
                                             "raw":  "20..22",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1013",
                        "clase":  "1013",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Redaccion Textos Acad. Cientif",
                        "subjectKey":  "electiva interdisciplinar::redaccion textos acad. cientif",
                        "subjectNameNorm":  "redaccion textos acad. cientif",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "01..03"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  1,
                                             "end":  3,
                                             "raw":  "01..03",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 01:00–03:00, modalidad Virtual). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1059",
                        "clase":  "1059",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Cine Y Politica",
                        "subjectKey":  "electiva interdisciplinar::cine y politica",
                        "subjectNameNorm":  "cine y politica",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "17..19"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  17,
                                             "end":  19,
                                             "raw":  "17..19",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1060",
                        "clase":  "1060",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Cine Y Politica",
                        "subjectKey":  "electiva interdisciplinar::cine y politica",
                        "subjectNameNorm":  "cine y politica",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "15..17"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  15,
                                             "end":  17,
                                             "raw":  "15..17",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1064",
                        "clase":  "1064",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Ecoturismo",
                        "subjectKey":  "electiva interdisciplinar::ecoturismo",
                        "subjectNameNorm":  "ecoturismo",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "19..21"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  19,
                                             "end":  21,
                                             "raw":  "19..21",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1065",
                        "clase":  "1065",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Ecoturismo",
                        "subjectKey":  "electiva interdisciplinar::ecoturismo",
                        "subjectNameNorm":  "ecoturismo",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "21..23"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  21,
                                             "end":  23,
                                             "raw":  "21..23",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1522",
                        "clase":  "1522",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Bioetica",
                        "subjectKey":  "electiva interdisciplinar::bioetica",
                        "subjectNameNorm":  "bioetica",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "01..03"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  1,
                                             "end":  3,
                                             "raw":  "01..03",
                                             "isEarlyMorning":  true
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Incluye franja de madrugada (Dom 01:00–03:00, modalidad Virtual). El sistema académico igualmente valida cruces en esta franja."
                                     ]
                    },
                    {
                        "id":  "1684",
                        "clase":  "1684",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Atencion Anim. Situa. Desastre",
                        "subjectKey":  "electiva interdisciplinar::atencion anim. situa. desastre",
                        "subjectNameNorm":  "atencion anim. situa. desastre",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "09..13",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  9,
                                             "end":  13,
                                             "raw":  "09..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  4,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1068",
                        "clase":  "1068",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Cultura De Paz",
                        "subjectKey":  "electiva interdisciplinar::cultura de paz",
                        "subjectNameNorm":  "cultura de paz",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "11..13"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  11,
                                             "end":  13,
                                             "raw":  "11..13",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1069",
                        "clase":  "1069",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Cultura De Paz",
                        "subjectKey":  "electiva interdisciplinar::cultura de paz",
                        "subjectNameNorm":  "cultura de paz",
                        "modalidad":  "Virtual",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "13..15"
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Dom",
                                             "dayIndex":  6,
                                             "start":  13,
                                             "end":  15,
                                             "raw":  "13..15",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2050",
                        "clase":  "2050",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Frances",
                        "subjectKey":  "electiva interdisciplinar::frances",
                        "subjectNameNorm":  "frances",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  5,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "16..18",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1266",
                        "clase":  "1266",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Finanzas Personales Y Proyecto",
                        "subjectKey":  "electiva interdisciplinar::finanzas personales y proyecto",
                        "subjectNameNorm":  "finanzas personales y proyecto",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1114",
                        "clase":  "1114",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Futbol",
                        "subjectKey":  "electiva interdisciplinar::futbol",
                        "subjectNameNorm":  "futbol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  "14..16",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mie",
                                             "dayIndex":  2,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Esta asignatura también se oferta en otra categoría: Electiva Deportiva / Electiva Interdisciplinar."
                                     ]
                    },
                    {
                        "id":  "1115",
                        "clase":  "1115",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Futbol",
                        "subjectKey":  "electiva interdisciplinar::futbol",
                        "subjectNameNorm":  "futbol",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  "14..16",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Vie",
                                             "dayIndex":  4,
                                             "start":  14,
                                             "end":  16,
                                             "raw":  "14..16",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [
                                         "Esta asignatura también se oferta en otra categoría: Electiva Deportiva / Electiva Interdisciplinar."
                                     ]
                    },
                    {
                        "id":  "1270",
                        "clase":  "1270",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Power Skills: Habilidades Para",
                        "subjectKey":  "electiva interdisciplinar::power skills: habilidades para",
                        "subjectNameNorm":  "power skills: habilidades para",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  "16..18",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "1271",
                        "clase":  "1271",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Power Skills: Habilidades Para",
                        "subjectKey":  "electiva interdisciplinar::power skills: habilidades para",
                        "subjectNameNorm":  "power skills: habilidades para",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  "18..20",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Lun",
                                             "dayIndex":  0,
                                             "start":  18,
                                             "end":  20,
                                             "raw":  "18..20",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2092",
                        "clase":  "2092",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Inteligencia Emocional",
                        "subjectKey":  "electiva interdisciplinar::inteligencia emocional",
                        "subjectNameNorm":  "inteligencia emocional",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  "",
                                        "Mar":  "09..11",
                                        "Mie":  ".",
                                        "Jue":  ".",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Mar",
                                             "dayIndex":  1,
                                             "start":  9,
                                             "end":  11,
                                             "raw":  "09..11",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    },
                    {
                        "id":  "2093",
                        "clase":  "2093",
                        "semestre":  "Electiva Interdisciplinar",
                        "asignatura":  "Inteligencia Emocional",
                        "subjectKey":  "electiva interdisciplinar::inteligencia emocional",
                        "subjectNameNorm":  "inteligencia emocional",
                        "modalidad":  "Presencial",
                        "equiv":  "",
                        "page":  6,
                        "rawDays":  {
                                        "Lun":  ".",
                                        "Mar":  ".",
                                        "Mie":  ".",
                                        "Jue":  "16..18",
                                        "Vie":  ".",
                                        "Sab":  ".",
                                        "Dom":  "."
                                    },
                        "sessions":  [
                                         {
                                             "day":  "Jue",
                                             "dayIndex":  3,
                                             "start":  16,
                                             "end":  18,
                                             "raw":  "16..18",
                                             "isEarlyMorning":  false
                                         }
                                     ],
                        "totalHours":  2,
                        "hasSchedule":  true,
                        "warnings":  [

                                     ]
                    }
                ]
};
