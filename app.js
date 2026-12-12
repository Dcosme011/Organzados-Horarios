(function () {
  "use strict";

  // Clave aislada por ruta/carpeta (evita que dos copias locales en distintas carpetas compartan localStorage)
  const PATH_SCOPE = (window.location.pathname || "/")
    .toLowerCase()
    .replace(/\\/g, "/")
    .replace(/[^a-z0-9/_.-]/g, "");
  const STORAGE_KEY = `horario_planner_v2::${PATH_SCOPE}`;
  const DAYS = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"];
  const DAY_NAMES_FULL = {
    Lun: "Lunes",
    Mar: "Martes",
    Mie: "Miércoles",
    Jue: "Jueves",
    Vie: "Viernes",
    Sab: "Sábado",
    Dom: "Domingo"
  };

  const GRID_START_HOUR = 6;  // 06:00
  const GRID_END_HOUR = 23;   // 23:00

  function getHourHeight() {
    return state.compactCalendar ? 30 : 44;
  }

  const state = {
    datasets: [],
    activeDatasetId: "",
    activePlan: "A",
    plansByDataset: {},
    allowConflicts: false,
    hoveredClassId: null,
    expandedSubjects: new Set(),
    expandAll: false,
    filters: {
      search: "",
      semestre: "ALL",
      modalidad: "ALL",
      days: new Set(),
      onlyCompatible: false,
      onlyEnrolled: false
    },
    autoGenSelectedSubjects: new Set(),
    compactCalendar: false,
    hasUnsavedJsonChanges: false,
    theme: "light"
  };

  // --- UTILIDADES ---
  function normalize(str) {
    return window.SchedulePdfParser.normalizeText(str);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatHour(h) {
    return `${String(h).padStart(2, "0")}:00`;
  }

  function formatSession(s) {
    const dLabel = s.day === "Mie" ? "Mié" : s.day === "Sab" ? "Sáb" : s.day;
    return `${dLabel} ${formatHour(s.start)}–${formatHour(s.end)}`;
  }

  function showToast(msg, type = "info") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 3600);
  }

  function semesterSortWeight(sem) {
    const num = parseInt(sem, 10);
    if (!isNaN(num) && String(num) === String(sem).trim()) return num;
    const s = normalize(sem);
    if (s.includes("profundizacion")) return 101;
    if (s.includes("ingenieria")) return 102;
    if (s.includes("interdisciplinar")) return 103;
    if (s.includes("artistica")) return 104;
    if (s.includes("deportiva")) return 105;
    return 200;
  }

  function formatSemestreShort(sem) {
    if (/^\d+$/.test(String(sem).trim())) return `Semestre ${sem}`;
    return sem;
  }

  function isCampusModality(modalidad, session) {
    if (session && session.isEarlyMorning) return false;
    const m = normalize(modalidad);
    return m === "presencial" || m === "modular" || m === "mixta";
  }

  function isRemoteModality(modalidad) {
    const m = normalize(modalidad);
    return m === "virtual" || m === "mediada";
  }

  // --- GESTIÓN DE ESTADO Y PERSISTENCIA ---
  function ensurePlansForDataset(dsId) {
    if (!state.plansByDataset[dsId]) {
      state.plansByDataset[dsId] = {
        A: { classIds: [], blockedSlots: [] },
        B: { classIds: [], blockedSlots: [] },
        C: { classIds: [], blockedSlots: [] }
      };
    }
    for (const p of ["A", "B", "C"]) {
      if (!state.plansByDataset[dsId][p]) {
        state.plansByDataset[dsId][p] = { classIds: [], blockedSlots: [] };
      }
      if (!Array.isArray(state.plansByDataset[dsId][p].classIds)) {
        state.plansByDataset[dsId][p].classIds = [];
      }
      if (!Array.isArray(state.plansByDataset[dsId][p].blockedSlots)) {
        state.plansByDataset[dsId][p].blockedSlots = [];
      }
    }
  }

  function loadState() {
    const builtIn = window.DEFAULT_SCHEDULE_DATASET;
    state.datasets = [builtIn];
    state.activeDatasetId = builtIn.id;
    ensurePlansForDataset(builtIn.id);

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved.customDatasets)) {
          for (const ds of saved.customDatasets) {
            if (ds && ds.id && Array.isArray(ds.classes)) {
              state.datasets.push(ds);
              ensurePlansForDataset(ds.id);
            }
          }
        }
        if (saved.plansByDataset && typeof saved.plansByDataset === "object") {
          for (const [dsId, plans] of Object.entries(saved.plansByDataset)) {
            state.plansByDataset[dsId] = plans;
            ensurePlansForDataset(dsId);
          }
        }
        if (saved.activeDatasetId && state.datasets.some((d) => d.id === saved.activeDatasetId)) {
          state.activeDatasetId = saved.activeDatasetId;
        }
        if (["A", "B", "C"].includes(saved.activePlan)) {
          state.activePlan = saved.activePlan;
        }
        if (saved.theme === "dark" || saved.theme === "light") {
          state.theme = saved.theme;
        }
        if (typeof saved.compactCalendar === "boolean") {
          state.compactCalendar = saved.compactCalendar;
        }
      }
    } catch (_e) {
      // Ignorar datos corruptos de localStorage
    }
    applyTheme();
    applyCompactMode();
  }

  function updateUnsavedIndicator() {
    const dot = document.getElementById("unsavedDot");
    if (dot) {
      dot.classList.toggle("visible", Boolean(state.hasUnsavedJsonChanges));
    }
  }

  function saveState(markDirtyJson = true) {
    if (markDirtyJson) {
      state.hasUnsavedJsonChanges = true;
    }
    updateUnsavedIndicator();
    try {
      const customDatasets = state.datasets.filter((d) => !d.isBuiltIn);
      const payload = {
        activeDatasetId: state.activeDatasetId,
        activePlan: state.activePlan,
        plansByDataset: state.plansByDataset,
        customDatasets,
        compactCalendar: state.compactCalendar,
        theme: state.theme
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_e) {
      showToast("Advertencia: memoria local llena; usa 'Descargar sesión' para guardar tus horarios.", "error");
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("btnThemeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applyCompactMode() {
    document.body.classList.toggle("compact-calendar", state.compactCalendar);
    const btn = document.getElementById("btnCompactToggle");
    if (btn) {
      btn.textContent = state.compactCalendar ? "↕️ Vista Normal" : "↕️ Vista Compacta";
      btn.classList.toggle("btn-accent", state.compactCalendar);
    }
  }

  function getActiveDataset() {
    return state.datasets.find((d) => d.id === state.activeDatasetId) || state.datasets[0];
  }

  function getActivePlanObj() {
    const ds = getActiveDataset();
    ensurePlansForDataset(ds.id);
    return state.plansByDataset[ds.id][state.activePlan];
  }

  function getEnrolledClasses() {
    const ds = getActiveDataset();
    const plan = getActivePlanObj();
    const map = new Map(ds.classes.map((c) => [c.id, c]));
    return plan.classIds.map((id) => map.get(id)).filter(Boolean);
  }

  // --- MOTOR DE VALIDACIÓN DE CRUCES, MATERIAS Y MODALIDADES ---
  function sessionsOverlap(s1, s2) {
    if (s1.day !== s2.day) return false;
    return Math.max(s1.start, s2.start) < Math.min(s1.end, s2.end);
  }

  function overlapRangeText(s1, s2) {
    const st = Math.max(s1.start, s2.start);
    const en = Math.min(s1.end, s2.end);
    const dLabel = s1.day === "Mie" ? "Mié" : s1.day === "Sab" ? "Sáb" : s1.day;
    return `${dLabel} ${formatHour(st)}–${formatHour(en)}`;
  }

  /**
   * Evalúa un grupo candidato frente al plan actual.
   * Si ya hay otro grupo de la MISMA asignatura inscrito, evalúa como reemplazo (sin falso cruce consigo misma).
   */
  function evaluateCandidate(candidate) {
    const plan = getActivePlanObj();
    const enrolled = getEnrolledClasses();
    const isSelected = plan.classIds.includes(candidate.id);

    const sameSubjectEnrolled = enrolled.find(
      (c) => c.id !== candidate.id && c.subjectKey === candidate.subjectKey
    );
    const crossCategoryDuplicate = enrolled.find(
      (c) =>
        c.id !== candidate.id &&
        c.subjectKey !== candidate.subjectKey &&
        c.subjectNameNorm === candidate.subjectNameNorm
    );

    const conflicts = [];
    const conflictingSessionKeys = new Set();

    // Comparar contra las demás materias inscritas (excluyendo la misma asignatura si sería cambio de grupo)
    for (const other of enrolled) {
      if (other.id === candidate.id) continue;
      if (!isSelected && sameSubjectEnrolled && other.id === sameSubjectEnrolled.id) continue;

      for (const sCand of candidate.sessions) {
        for (const sOther of other.sessions) {
          if (sessionsOverlap(sCand, sOther)) {
            conflictingSessionKeys.add(`${sCand.day}-${sCand.start}-${sCand.end}`);
            conflicts.push({
              type: "class",
              otherClass: other,
              rangeText: overlapRangeText(sCand, sOther),
              message: `Cruza con ${other.asignatura} (${other.clase}) • ${overlapRangeText(sCand, sOther)}`
            });
          }
        }
      }
    }

    // Comparar contra bloques personales bloqueados por el usuario
    for (const b of plan.blockedSlots) {
      for (const sCand of candidate.sessions) {
        if (sessionsOverlap(sCand, b)) {
          conflictingSessionKeys.add(`${sCand.day}-${sCand.start}-${sCand.end}`);
          conflicts.push({
            type: "blocked",
            rangeText: overlapRangeText(sCand, b),
            message: `Cruza con tu hora bloqueada • ${overlapRangeText(sCand, b)}`
          });
        }
      }
    }

    return {
      isSelected,
      sameSubjectEnrolled,
      crossCategoryDuplicate,
      conflicts,
      conflictingSessionKeys,
      isCompatible: conflicts.length === 0 && !crossCategoryDuplicate
    };
  }

  /**
   * Analiza integralmente el horario actual: cruces activos, duplicados, traslados Presencial<->Virtual,
   * horas por modalidad, días de campus y huecos muertos.
   */
  function analyzeActiveSchedule() {
    const plan = getActivePlanObj();
    const enrolled = getEnrolledClasses();

    let totalHours = 0;
    let presencialLikeHours = 0;
    let virtualLikeHours = 0;
    const campusDays = new Set();
    const activeConflicts = [];
    const conflictingClassIds = new Set();
    const transitionWarnings = [];
    const infoNotes = [];

    // 1. Contabilizar horas y días en campus
    for (const cls of enrolled) {
      totalHours += cls.totalHours;
      if (!cls.hasSchedule) {
        transitionWarnings.push(
          `La clase ${cls.clase} (${cls.asignatura}) no tiene franja horaria asignada en el PDF oficial.`
        );
      }
      for (const s of cls.sessions) {
        const dur = s.end - s.start;
        if (isCampusModality(cls.modalidad, s)) {
          presencialLikeHours += dur;
          campusDays.add(s.day);
        } else {
          virtualLikeHours += dur;
        }
        if (s.isEarlyMorning) {
          infoNotes.push(
            `${cls.asignatura} (${cls.clase}, ${cls.modalidad}) incluye franja de madrugada ${formatSession(s)} visible en la barra superior del calendario.`
          );
        }
      }
    }

    // 2. Detectar cruces activos entre materias inscritas
    for (let i = 0; i < enrolled.length; i++) {
      for (let j = i + 1; j < enrolled.length; j++) {
        const a = enrolled[i];
        const b = enrolled[j];
        if (a.subjectNameNorm === b.subjectNameNorm) {
          activeConflicts.push(
            `Materia duplicada: tienes inscrita "${a.asignatura}" dos veces (Clase ${a.clase} y Clase ${b.clase}).`
          );
          conflictingClassIds.add(a.id);
          conflictingClassIds.add(b.id);
        }
        for (const sa of a.sessions) {
          for (const sb of b.sessions) {
            if (sessionsOverlap(sa, sb)) {
              activeConflicts.push(
                `Cruce de horario (${overlapRangeText(sa, sb)}): ${a.asignatura} [${a.clase}] choca con ${b.asignatura} [${b.clase}].`
              );
              conflictingClassIds.add(a.id);
              conflictingClassIds.add(b.id);
            }
          }
        }
      }

      // Cruce con horas bloqueadas
      const a = enrolled[i];
      for (const sa of a.sessions) {
        for (const blk of plan.blockedSlots) {
          if (sessionsOverlap(sa, blk)) {
            activeConflicts.push(
              `Cruce con hora personal bloqueada (${overlapRangeText(sa, blk)}): ${a.asignatura} [${a.clase}].`
            );
            conflictingClassIds.add(a.id);
          }
        }
      }
    }

    // 3. Huecos muertos entre clases y alertas de traslado inmediato Presencial <-> Virtual
    let totalGapHours = 0;
    const hoursPerDay = {};
    for (const d of DAYS) hoursPerDay[d] = 0;

    for (const d of DAYS) {
      const daySessions = [];
      for (const cls of enrolled) {
        for (const s of cls.sessions) {
          if (s.day === d) {
            hoursPerDay[d] += s.end - s.start;
            if (!s.isEarlyMorning) {
              daySessions.push({ ...s, cls });
            }
          }
        }
      }
      daySessions.sort((a, b) => a.start - b.start || a.end - b.end);

      for (let k = 0; k + 1 < daySessions.length; k++) {
        const cur = daySessions[k];
        const nxt = daySessions[k + 1];
        const gap = nxt.start - cur.end;
        if (gap > 0) {
          // Solo contar hueco real si al menos una o ambas son en el día activo
          totalGapHours += gap;
        }
        if (gap === 0 && cur.cls.id !== nxt.cls.id) {
          const curCampus = isCampusModality(cur.cls.modalidad, cur);
          const nxtCampus = isCampusModality(nxt.cls.modalidad, nxt);
          const curRemote = isRemoteModality(cur.cls.modalidad);
          const nxtRemote = isRemoteModality(nxt.cls.modalidad);
          if ((curCampus && nxtRemote) || (curRemote && nxtCampus)) {
            transitionWarnings.push(
              `Traslado sin margen el ${DAY_NAMES_FULL[d]} a las ${formatHour(cur.end)}: pasas de "${cur.cls.asignatura}" (${cur.cls.modalidad}) directamente a "${nxt.cls.asignatura}" (${nxt.cls.modalidad}) sin tiempo de desplazamiento.`
            );
          }
        }
      }
    }

    return {
      enrolled,
      totalHours,
      presencialLikeHours,
      virtualLikeHours,
      campusDaysCount: campusDays.size,
      totalGapHours,
      hoursPerDay,
      activeConflicts,
      conflictingClassIds,
      transitionWarnings,
      infoNotes
    };
  }

  // --- ACCIONES DE INSCRIPCIÓN / DESINSCRIPCIÓN ---
  function toggleEnrollClass(classId) {
    const ds = getActiveDataset();
    const plan = getActivePlanObj();
    const cls = ds.classes.find((c) => c.id === classId);
    if (!cls) return;

    // Si ya está inscrita, quitarla
    const existingIdx = plan.classIds.indexOf(classId);
    if (existingIdx >= 0) {
      plan.classIds.splice(existingIdx, 1);
      saveState();
      renderAll();
      showToast(`Retirada: ${cls.asignatura} (Clase ${cls.clase})`);
      return;
    }

    const evalRes = evaluateCandidate(cls);

    // Validar duplicado en otra categoría (ej. Futbol Deportiva vs Futbol Interdisciplinar)
    if (evalRes.crossCategoryDuplicate && !state.allowConflicts) {
      showToast(
        `Ya inscribiste "${evalRes.crossCategoryDuplicate.asignatura}" en ${evalRes.crossCategoryDuplicate.semestre} (Clase ${evalRes.crossCategoryDuplicate.clase}). Retírala primero para no duplicar la materia.`,
        "error"
      );
      return;
    }

    // Validar cruce de horario
    if (evalRes.conflicts.length > 0 && !state.allowConflicts) {
      showToast(`No se puede inscribir Clase ${cls.clase}: ${evalRes.conflicts[0].message}`, "error");
      return;
    }

    // Si ya había otro grupo de la misma materia, reemplazarlo limpiamente
    if (evalRes.sameSubjectEnrolled) {
      const oldIdx = plan.classIds.indexOf(evalRes.sameSubjectEnrolled.id);
      if (oldIdx >= 0) plan.classIds.splice(oldIdx, 1);
      plan.classIds.push(cls.id);
      saveState();
      renderAll();
      showToast(
        `Grupo cambiado: ${cls.asignatura} (${evalRes.sameSubjectEnrolled.clase} → ${cls.clase})`,
        "success"
      );
      return;
    }

    plan.classIds.push(cls.id);
    saveState();
    renderAll();
    showToast(`Inscrita: ${cls.asignatura} (Clase ${cls.clase})`, "success");
  }

  function toggleBlockedSlot(day, hour) {
    const plan = getActivePlanObj();
    const idx = plan.blockedSlots.findIndex((b) => b.day === day && hour >= b.start && hour < b.end);
    if (idx >= 0) {
      plan.blockedSlots.splice(idx, 1);
    } else {
      // No bloquear encima de una clase ya inscrita a menos que esté permitido
      const enrolled = getEnrolledClasses();
      const cand = { day, start: hour, end: hour + 1 };
      const hit = enrolled.find((c) => c.sessions.some((s) => sessionsOverlap(s, cand)));
      if (hit && !state.allowConflicts) {
        showToast(
          `Esa hora ya está ocupada por ${hit.asignatura} (${hit.clase}). Haz clic en la tarjeta para quitar la clase.`,
          "error"
        );
        return;
      }
      plan.blockedSlots.push(cand);
    }
    saveState();
    renderAll();
  }

  // --- RENDERIZADO DE INTERFAZ ---
  function populateFilterDropdowns() {
    const ds = getActiveDataset();
    const semSelect = document.getElementById("filterSemestre");
    const modSelect = document.getElementById("filterModalidad");
    const autoSemSelect = document.getElementById("autoGenSemQuick");

    const uniqueSems = Array.from(new Set(ds.classes.map((c) => c.semestre))).sort(
      (a, b) => semesterSortWeight(a) - semesterSortWeight(b) || a.localeCompare(b)
    );
    const uniqueMods = Array.from(new Set(ds.classes.map((c) => c.modalidad))).sort();

    const prevSem = state.filters.semestre;
    semSelect.innerHTML = `<option value="ALL">Todos los semestres / electivas (${uniqueSems.length})</option>`;
    autoSemSelect.innerHTML = "";
    for (const s of uniqueSems) {
      const count = new Set(ds.classes.filter((c) => c.semestre === s).map((c) => c.subjectKey)).size;
      const label = `${formatSemestreShort(s)} (${count} mat.)`;
      semSelect.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(s)}">${escapeHtml(label)}</option>`);
      autoSemSelect.insertAdjacentHTML("beforeend", `<option value="${escapeHtml(s)}">${escapeHtml(label)}</option>`);
    }
    semSelect.value = uniqueSems.includes(prevSem) ? prevSem : "ALL";
    state.filters.semestre = semSelect.value;

    const prevMod = state.filters.modalidad;
    modSelect.innerHTML = `<option value="ALL">Todas las modalidades</option>`;
    for (const m of uniqueMods) {
      const count = ds.classes.filter((c) => c.modalidad === m).length;
      modSelect.insertAdjacentHTML(
        "beforeend",
        `<option value="${escapeHtml(m)}">${escapeHtml(m)} (${count})</option>`
      );
    }
    modSelect.value = uniqueMods.includes(prevMod) ? prevMod : "ALL";
    state.filters.modalidad = modSelect.value;
  }

  function renderHeaderInfo() {
    const ds = getActiveDataset();
    document.getElementById("activeDatasetBadge").textContent = ds.periodo || ds.sourceFile;
    document.getElementById("activeDatasetSub").textContent =
      `${ds.audit.totalClasses} grupos verificados (${ds.audit.uniqueSubjectsByCategory} materias) • Fuente: ${ds.sourceFile}`;
    document.getElementById("currentPlanLabel").textContent = `Plan ${state.activePlan}`;

    document.querySelectorAll(".plan-tab").forEach((btn) => {
      const p = btn.dataset.plan;
      const pCount = (state.plansByDataset[ds.id]?.[p]?.classIds || []).length;
      btn.textContent = pCount > 0 ? `Plan ${p} (${pCount})` : `Plan ${p}`;
      btn.classList.toggle("active", p === state.activePlan);
    });

    const plan = getActivePlanObj();
    const btnClearBlocked = document.getElementById("btnClearBlocked");
    btnClearBlocked.style.display = plan.blockedSlots.length > 0 ? "inline-flex" : "none";
    if (plan.blockedSlots.length > 0) {
      btnClearBlocked.textContent = `Quitar ${plan.blockedSlots.length}h bloqueadas`;
    }
  }

  function renderCatalog() {
    const ds = getActiveDataset();
    const listEl = document.getElementById("catalogList");
    const q = normalize(state.filters.search);
    const enrolledIds = new Set(getActivePlanObj().classIds);

    // Agrupar clases por subjectKey
    const subjectMap = new Map();
    for (const cls of ds.classes) {
      if (!subjectMap.has(cls.subjectKey)) {
        subjectMap.set(cls.subjectKey, {
          subjectKey: cls.subjectKey,
          semestre: cls.semestre,
          asignatura: cls.asignatura,
          groups: []
        });
      }
      subjectMap.get(cls.subjectKey).groups.push(cls);
    }

    const subjects = Array.from(subjectMap.values()).sort(
      (a, b) =>
        semesterSortWeight(a.semestre) - semesterSortWeight(b.semestre) ||
        a.asignatura.localeCompare(b.asignatura)
    );

    let visibleSubjects = 0;
    let visibleGroups = 0;
    const htmlParts = [];

    for (const subj of subjects) {
      const hasEnrolledGroup = subj.groups.find((g) => enrolledIds.has(g.id));
      if (state.filters.onlyEnrolled && !hasEnrolledGroup) continue;
      if (state.filters.semestre !== "ALL" && subj.semestre !== state.filters.semestre) continue;

      const filteredGroups = [];
      let totalCompatInSubj = 0;

      for (const grp of subj.groups) {
        const ev = evaluateCandidate(grp);
        if (ev.isCompatible || ev.isSelected) totalCompatInSubj++;

        if (state.filters.modalidad !== "ALL" && grp.modalidad !== state.filters.modalidad) continue;
        if (state.filters.days.size > 0) {
          const matchesDay = grp.sessions.some((s) => state.filters.days.has(s.day));
          if (!matchesDay) continue;
        }
        if (state.filters.onlyCompatible && !ev.isCompatible && !ev.isSelected) continue;
        if (q) {
          const hay = normalize(`${grp.asignatura} ${grp.clase} ${grp.semestre} ${grp.modalidad}`);
          if (!hay.includes(q)) continue;
        }

        filteredGroups.push({ grp, ev });
      }

      if (filteredGroups.length === 0) continue;
      visibleSubjects++;
      visibleGroups += filteredGroups.length;

      const autoExpand =
        state.expandAll ||
        Boolean(q) ||
        state.filters.semestre !== "ALL" ||
        state.filters.onlyEnrolled ||
        Boolean(hasEnrolledGroup) ||
        state.expandedSubjects.has(subj.subjectKey);

      const compatClass = totalCompatInSubj > 0 ? "ok" : "none";
      const compatText =
        totalCompatInSubj > 0
          ? `${totalCompatInSubj}/${subj.groups.length} disp.`
          : `0/${subj.groups.length} sin cruce`;

      const groupsHtml = filteredGroups
        .map(({ grp, ev }) => {
          const sessionsHtml = grp.hasSchedule
            ? grp.sessions
                .map((s) => {
                  const key = `${s.day}-${s.start}-${s.end}`;
                  const isConf = ev.conflictingSessionKeys.has(key);
                  return `<span class="session-chip ${isConf ? "conflict" : ""} ${s.isEarlyMorning ? "early" : ""}">${escapeHtml(formatSession(s))}</span>`;
                })
                .join("")
            : `<span class="session-chip" style="border-style:dashed;color:var(--warning);">Sin horario en PDF</span>`;

          const alertsHtml = [];
          if (!ev.isSelected && ev.conflicts.length > 0) {
            alertsHtml.push(
              `<div class="group-alert conflict">⛔ ${escapeHtml(ev.conflicts[0].message)}</div>`
            );
          }
          if (!ev.isSelected && ev.crossCategoryDuplicate) {
            alertsHtml.push(
              `<div class="group-alert warn">⚠️ Ya inscrita en ${escapeHtml(ev.crossCategoryDuplicate.semestre)} (Clase ${escapeHtml(ev.crossCategoryDuplicate.clase)})</div>`
            );
          }
          for (const w of grp.warnings) {
            alertsHtml.push(`<div class="group-alert warn">ℹ️ ${escapeHtml(w)}</div>`);
          }

          let actionBtn = "";
          if (ev.isSelected) {
            actionBtn = `<button type="button" class="btn btn-sm btn-danger-ghost" data-enroll="${escapeHtml(grp.id)}">✓ Inscrita (Quitar)</button>`;
          } else if (ev.sameSubjectEnrolled) {
            const disabledAttr = ev.conflicts.length > 0 && !state.allowConflicts ? "disabled style='opacity:0.5;cursor:not-allowed'" : "";
            actionBtn = `<button type="button" class="btn btn-sm btn-accent" data-enroll="${escapeHtml(grp.id)}" ${disabledAttr}>⇄ Cambiar a ${escapeHtml(grp.clase)}</button>`;
          } else if (ev.conflicts.length > 0 && !state.allowConflicts) {
            actionBtn = `<button type="button" class="btn btn-sm" data-enroll="${escapeHtml(grp.id)}" style="opacity:0.6;">⛔ En cruce</button>`;
          } else {
            actionBtn = `<button type="button" class="btn btn-sm btn-primary" data-enroll="${escapeHtml(grp.id)}">+ Inscribir</button>`;
          }

          const itemClasses = [
            "group-item",
            ev.isSelected ? "is-selected" : "",
            ev.conflicts.length > 0 ? "has-conflict" : "",
            !grp.hasSchedule ? "no-schedule" : ""
          ]
            .filter(Boolean)
            .join(" ");

          return `
            <div class="${itemClasses}" data-preview-id="${escapeHtml(grp.id)}">
              <div class="group-top">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span class="clase-code">Nº ${escapeHtml(grp.clase)}</span>
                  ${grp.equiv ? `<span class="sem-tag">Equiv: ${escapeHtml(grp.equiv)}</span>` : ""}
                </div>
                <span class="mod-badge mod-${escapeHtml(grp.modalidad)}">${escapeHtml(grp.modalidad)}</span>
              </div>
              <div class="group-sessions">
                ${sessionsHtml}
                <span class="hours-tag">${grp.totalHours}h/sem</span>
              </div>
              ${alertsHtml.join("")}
              <div class="group-actions">${actionBtn}</div>
            </div>
          `;
        })
        .join("");

      htmlParts.push(`
        <div class="subject-card ${hasEnrolledGroup ? "enrolled" : ""} ${autoExpand ? "" : "collapsed"}" data-subj-key="${escapeHtml(subj.subjectKey)}">
          <div class="subject-header" data-toggle-subj="${escapeHtml(subj.subjectKey)}">
            <div class="subject-title-wrap">
              <div class="subject-meta-top">
                <span class="sem-tag">${escapeHtml(formatSemestreShort(subj.semestre))}</span>
                ${hasEnrolledGroup ? `<span class="enrolled-tag">Clase ${escapeHtml(hasEnrolledGroup.clase)}</span>` : ""}
              </div>
              <div class="subject-name">${escapeHtml(subj.asignatura)}</div>
            </div>
            <div class="subject-counts">
              <span class="compat-pill ${compatClass}">${escapeHtml(compatText)}</span>
              <span style="font-size:10.5px;color:var(--text-muted);">${autoExpand ? "▲" : "▼"}</span>
            </div>
          </div>
          <div class="subject-groups">${groupsHtml}</div>
        </div>
      `);
    }

    document.getElementById("catalogCountLabel").textContent =
      `Mostrando ${visibleSubjects} materias (${visibleGroups} grupos)`;

    if (htmlParts.length === 0) {
      listEl.innerHTML = `<div class="empty-state">No hay grupos que coincidan con los filtros actuales.</div>`;
    } else {
      listEl.innerHTML = htmlParts.join("");
    }
  }

  function renderMetricsAndAlerts(analysis) {
    const statusCard = document.getElementById("metricStatusCard");
    const statusVal = document.getElementById("metricStatusValue");
    const statusSub = document.getElementById("metricStatusSub");

    statusCard.classList.remove("status-ok", "status-warn", "status-error");
    if (analysis.activeConflicts.length > 0) {
      statusCard.classList.add("status-error");
      statusVal.textContent = `${analysis.activeConflicts.length} cruce(s) ⛔`;
      statusSub.textContent = "Resuelve los choques antes de inscribir";
    } else if (analysis.transitionWarnings.length > 0) {
      statusCard.classList.add("status-warn");
      statusVal.textContent = "Sin cruces ⚠️";
      statusSub.textContent = `${analysis.transitionWarnings.length} alerta(s) de traslado/horario`;
    } else {
      statusCard.classList.add("status-ok");
      statusVal.textContent = "Sin cruces ✓";
      statusSub.textContent =
        analysis.enrolled.length > 0
          ? "Horario 100% válido para matrícula"
          : "Selecciona materias en el panel izquierdo";
    }

    document.getElementById("metricSubjectsValue").textContent = String(analysis.enrolled.length);
    document.getElementById("metricSubjectsSub").textContent = `${analysis.totalHours} horas semanales en total`;

    document.getElementById("metricModalityValue").textContent = `${analysis.presencialLikeHours}h Campus`;
    document.getElementById("metricModalitySub").textContent = `${analysis.virtualLikeHours}h Virtual / Mediada / Madrugada`;

    document.getElementById("metricCampusDaysValue").textContent =
      `${analysis.campusDaysCount} ${analysis.campusDaysCount === 1 ? "día" : "días"}`;
    document.getElementById("metricGapsSub").textContent = `${analysis.totalGapHours}h en huecos entre clases`;

    // Banners detallados
    const bannersEl = document.getElementById("validationBanners");
    const banners = [];
    for (const err of analysis.activeConflicts) {
      banners.push(`<div class="v-banner error"><span>⛔</span><div><strong>Cruce detectado:</strong> ${escapeHtml(err)}</div></div>`);
    }
    for (const w of analysis.transitionWarnings) {
      banners.push(`<div class="v-banner warn"><span>⚠️</span><div><strong>Atención de modalidad / horario:</strong> ${escapeHtml(w)}</div></div>`);
    }
    for (const info of analysis.infoNotes) {
      banners.push(`<div class="v-banner info"><span>🌙</span><div>${escapeHtml(info)}</div></div>`);
    }
    bannersEl.innerHTML = banners.join("");
  }

  function computeSideBySideColumns(blocks) {
    // Si hay bloques superpuestos (en modo borrador con cruces), dividirlos en columnas paralelas
    const sorted = blocks.slice().sort((a, b) => a.start - b.start || b.end - a.end);
    const groups = [];
    let currentGroup = [];
    let groupMaxEnd = -1;

    for (const blk of sorted) {
      if (currentGroup.length === 0 || blk.start < groupMaxEnd) {
        currentGroup.push(blk);
        groupMaxEnd = Math.max(groupMaxEnd, blk.end);
      } else {
        groups.push(currentGroup);
        currentGroup = [blk];
        groupMaxEnd = blk.end;
      }
    }
    if (currentGroup.length > 0) groups.push(currentGroup);

    for (const grp of groups) {
      const cols = [];
      for (const blk of grp) {
        let placed = false;
        for (let c = 0; c < cols.length; c++) {
          if (cols[c] <= blk.start) {
            cols[c] = blk.end;
            blk.colIndex = c;
            placed = true;
            break;
          }
        }
        if (!placed) {
          blk.colIndex = cols.length;
          cols.push(blk.end);
        }
      }
      for (const blk of grp) {
        blk.totalCols = cols.length;
      }
    }
    return sorted;
  }

  function renderCalendar(analysis) {
    const ds = getActiveDataset();
    const plan = getActivePlanObj();

    // 1. Header de días
    const headerEl = document.getElementById("calendarHeader");
    headerEl.innerHTML =
      `<div class="cal-corner">HORA</div>` +
      DAYS.map(
        (d) => `
        <div class="cal-day-head">
          <span class="cal-day-name">${escapeHtml(DAY_NAMES_FULL[d])}</span>
          <span class="cal-day-hours">${analysis.hoursPerDay[d] > 0 ? `${analysis.hoursPerDay[d]}h` : "Libre"}</span>
        </div>`
      ).join("");

    // Obtener clase en previsualización (hover)
    let previewCls = null;
    let previewEval = null;
    if (state.hoveredClassId && !plan.classIds.includes(state.hoveredClassId)) {
      previewCls = ds.classes.find((c) => c.id === state.hoveredClassId) || null;
      if (previewCls) previewEval = evaluateCandidate(previewCls);
    }

    // 2. Franja especial Madrugada / Asincrónica (01:00 - 06:00)
    const earlyStrip = document.getElementById("earlyMorningStrip");
    const earlyByDay = {};
    for (const d of DAYS) earlyByDay[d] = [];
    let hasAnyEarly = false;

    for (const cls of analysis.enrolled) {
      for (const s of cls.sessions) {
        if (s.isEarlyMorning) {
          hasAnyEarly = true;
          earlyByDay[s.day].push({ cls, session: s, isPreview: false });
        }
      }
    }
    if (previewCls) {
      for (const s of previewCls.sessions) {
        if (s.isEarlyMorning) {
          hasAnyEarly = true;
          const isConf = previewEval.conflictingSessionKeys.has(`${s.day}-${s.start}-${s.end}`) || Boolean(previewEval.crossCategoryDuplicate);
          earlyByDay[s.day].push({ cls: previewCls, session: s, isPreview: true, isConf });
        }
      }
    }

    if (!hasAnyEarly) {
      earlyStrip.classList.add("hidden");
      earlyStrip.innerHTML = "";
    } else {
      earlyStrip.classList.remove("hidden");
      earlyStrip.innerHTML =
        `<div class="early-label"><span>01:00</span><span>06:00</span><span style="font-size:9px;opacity:0.8;">Madrug.</span></div>` +
        DAYS.map((d) => {
          const itemsHtml = earlyByDay[d]
            .map((item) => {
              const pClass = item.isPreview
                ? item.isConf
                  ? "preview-conflict"
                  : "preview-ok"
                : analysis.conflictingClassIds.has(item.cls.id)
                ? "is-conflict"
                : "";
              return `
                <div class="cal-block early-block mod-${escapeHtml(item.cls.modalidad)} ${pClass}"
                     ${!item.isPreview ? `data-remove-class="${escapeHtml(item.cls.id)}" title="Clic para retirar ${escapeHtml(item.cls.asignatura)}"` : ""}>
                  <div class="block-top">
                    <span>#${escapeHtml(item.cls.clase)} • ${formatHour(item.session.start)}–${formatHour(item.session.end)}</span>
                    ${!item.isPreview ? `<button type="button" class="block-remove" data-remove-class="${escapeHtml(item.cls.id)}">✕</button>` : ""}
                  </div>
                  <div class="block-title">${escapeHtml(item.cls.asignatura)}</div>
                  <div class="block-meta">${escapeHtml(item.cls.modalidad)}</div>
                </div>
              `;
            })
            .join("");
          return `<div class="early-day-cell">${itemsHtml}</div>`;
        }).join("");
    }

    // 3. Cuerpo horario regular (06:00 - 23:00)
    const bodyEl = document.getElementById("calendarBody");
    const totalHoursCount = GRID_END_HOUR - GRID_START_HOUR;

    let gutterHtml = `<div class="time-gutter">`;
    for (let h = GRID_START_HOUR; h < GRID_END_HOUR; h++) {
      gutterHtml += `<div class="time-slot-label">${formatHour(h)}</div>`;
    }
    gutterHtml += `</div>`;

    const dayColumnsHtml = DAYS.map((d) => {
      let cellsHtml = "";
      for (let h = GRID_START_HOUR; h < GRID_END_HOUR; h++) {
        cellsHtml += `<div class="hour-cell" data-day="${d}" data-hour="${h}" title="Clic para bloquear/desbloquear ${DAY_NAMES_FULL[d]} ${formatHour(h)}–${formatHour(h + 1)}"></div>`;
      }

      // Bloques regulares inscritos
      const dayBlocks = [];
      for (const cls of analysis.enrolled) {
        for (const s of cls.sessions) {
          if (s.day === d && !s.isEarlyMorning) {
            dayBlocks.push({
              kind: "class",
              cls,
              start: Math.max(GRID_START_HOUR, s.start),
              end: Math.min(GRID_END_HOUR, s.end),
              rawSession: s,
              isConflict: analysis.conflictingClassIds.has(cls.id)
            });
          }
        }
      }

      // Bloques personales bloqueados
      for (const blk of plan.blockedSlots) {
        if (blk.day === d) {
          dayBlocks.push({
            kind: "blocked",
            start: blk.start,
            end: blk.end
          });
        }
      }

      computeSideBySideColumns(dayBlocks);
    const hourHeight = window.matchMedia && window.matchMedia("print").matches ? 28 : getHourHeight();

      let blocksHtml = dayBlocks
        .map((b) => {
          const topPx = (b.start - GRID_START_HOUR) * hourHeight + 1;
          const heightPx = Math.max(22, (b.end - b.start) * hourHeight - 3);
          const widthPct = 100 / (b.totalCols || 1);
          const leftPct = (b.colIndex || 0) * widthPct;
          const posStyle = `top:${topPx}px;height:${heightPx}px;left:calc(${leftPct}% + 2px);width:calc(${widthPct}% - 4px);`;

          if (b.kind === "blocked") {
            return `
              <div class="cal-block blocked-slot" style="${posStyle}" data-unblock-day="${d}" data-unblock-hour="${b.start}" title="Clic para desbloquear esta hora">
                <div class="block-top">
                  <span>🔒 Bloqueado</span>
                  <span>${formatHour(b.start)}–${formatHour(b.end)}</span>
                </div>
              </div>
            `;
          }

          return `
            <div class="cal-block mod-${escapeHtml(b.cls.modalidad)} ${b.isConflict ? "is-conflict" : ""}"
                 style="${posStyle}"
                 title="${escapeHtml(b.cls.asignatura)} (Clase ${escapeHtml(b.cls.clase)}) • ${formatSession(b.rawSession)} • ${escapeHtml(b.cls.modalidad)}">
              <div class="block-top">
                <span>#${escapeHtml(b.cls.clase)} • ${formatHour(b.rawSession.start)}–${formatHour(b.rawSession.end)}</span>
                <button type="button" class="block-remove" data-remove-class="${escapeHtml(b.cls.id)}" title="Retirar materia">✕</button>
              </div>
              <div class="block-title">${escapeHtml(b.cls.asignatura)}</div>
              <div class="block-meta">${escapeHtml(b.cls.modalidad)} • Sem. ${escapeHtml(b.cls.semestre)}</div>
            </div>
          `;
        })
        .join("");

      // Previsualización fantasma (hover)
      if (previewCls) {
        for (const s of previewCls.sessions) {
          if (s.day === d && !s.isEarlyMorning) {
            const topPx = (Math.max(GRID_START_HOUR, s.start) - GRID_START_HOUR) * hourHeight + 1;
            const heightPx = Math.max(22, (Math.min(GRID_END_HOUR, s.end) - Math.max(GRID_START_HOUR, s.start)) * hourHeight - 3);
            const isConf =
              previewEval.conflictingSessionKeys.has(`${s.day}-${s.start}-${s.end}`) ||
              Boolean(previewEval.crossCategoryDuplicate);
            blocksHtml += `
              <div class="cal-block ${isConf ? "preview-conflict" : "preview-ok"}" style="top:${topPx}px;height:${heightPx}px;">
                <div class="block-top">
                  <span>${isConf ? "⛔ CRUCE" : "✓ PREVIEW"} #${escapeHtml(previewCls.clase)}</span>
                  <span>${formatHour(s.start)}–${formatHour(s.end)}</span>
                </div>
                <div class="block-title">${escapeHtml(previewCls.asignatura)}</div>
                <div class="block-meta">${escapeHtml(previewCls.modalidad)}</div>
              </div>
            `;
          }
        }
      }

      return `<div class="day-column" style="height:${totalHoursCount * hourHeight}px;">${cellsHtml}${blocksHtml}</div>`;
    }).join("");

    bodyEl.innerHTML = gutterHtml + dayColumnsHtml;
  }

  function renderEnrolledTable(analysis) {
    const tbody = document.getElementById("enrolledTableBody");
    if (analysis.enrolled.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-state">
            Aún no has agregado materias en el <b>Plan ${escapeHtml(state.activePlan)}</b>.
            Busca asignaturas en el panel izquierdo o usa el botón <b>✨ Auto-Organizar</b>.
          </td>
        </tr>`;
      return;
    }

    tbody.innerHTML = analysis.enrolled
      .map((cls) => {
        const hasConf = analysis.conflictingClassIds.has(cls.id);
        const schedText = cls.hasSchedule
          ? cls.sessions.map(formatSession).join(", ")
          : "Sin horario asignado en PDF";
        const statusHtml = hasConf
          ? `<span class="compat-pill none">En cruce ⛔</span>`
          : !cls.hasSchedule
          ? `<span class="compat-pill" style="background:var(--warning-soft);color:var(--warning);">Sin hora ⚠️</span>`
          : `<span class="compat-pill ok">Válida ✓</span>`;

        return `
          <tr>
            <td><span class="clase-code">${escapeHtml(cls.clase)}</span></td>
            <td>${escapeHtml(formatSemestreShort(cls.semestre))}</td>
            <td><strong>${escapeHtml(cls.asignatura)}</strong></td>
            <td>${escapeHtml(schedText)}</td>
            <td>${cls.totalHours}h</td>
            <td><span class="mod-badge mod-${escapeHtml(cls.modalidad)}">${escapeHtml(cls.modalidad)}</span></td>
            <td>${statusHtml}</td>
            <td style="text-align:right;">
              <button type="button" class="btn btn-sm btn-danger-ghost" data-remove-class="${escapeHtml(cls.id)}">Quitar</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAll() {
    renderHeaderInfo();
    const analysis = analyzeActiveSchedule();
    renderMetricsAndAlerts(analysis);
    renderCatalog();
    renderCalendar(analysis);
    renderEnrolledTable(analysis);
  }

  // --- MODAL PDF Y AUDITORÍA ---
  function renderPdfModal() {
    const ds = getActiveDataset();
    const listEl = document.getElementById("savedDatasetsList");

    listEl.innerHTML = state.datasets
      .map((d) => {
        const isActive = d.id === ds.id;
        return `
          <div class="dataset-row ${isActive ? "active" : ""}">
            <div>
              <strong>${escapeHtml(d.label)}</strong>
              <div style="font-size:11.5px;color:var(--text-muted);">
                ${d.audit.totalClasses} grupos • ${d.audit.uniqueSubjectsByCategory} materias • ${d.pageCount} págs.
                ${d.isBuiltIn ? "• Oficial pre-cargado" : `• Cargado (${escapeHtml(d.sourceFile)})`}
              </div>
            </div>
            <div style="display:flex;gap:6px;">
              ${
                isActive
                  ? `<span class="compat-pill ok">Activo</span>`
                  : `<button type="button" class="btn btn-sm btn-primary" data-activate-ds="${escapeHtml(d.id)}">Usar este horario</button>`
              }
              ${
                !d.isBuiltIn
                  ? `<button type="button" class="btn btn-sm btn-danger-ghost" data-delete-ds="${escapeHtml(d.id)}">Eliminar</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    // Resumen de auditoría del dataset activo
    const byMod = {};
    for (const c of ds.classes) byMod[c.modalidad] = (byMod[c.modalidad] || 0) + 1;
    const modSummary = Object.entries(byMod)
      .map(([m, cnt]) => `<span class="mod-badge mod-${escapeHtml(m)}">${escapeHtml(m)}: ${cnt}</span>`)
      .join(" ");

    const anomaliesHtml =
      ds.audit.anomalies && ds.audit.anomalies.length > 0
        ? `<ul style="margin:6px 0 0;padding-left:18px;font-size:12px;color:var(--text-secondary);">
            ${ds.audit.anomalies.map((a) => `<li>${escapeHtml(a.message)}</li>`).join("")}
           </ul>`
        : `<p style="margin:6px 0 0;font-size:12px;color:var(--success);">Sin observaciones especiales detectadas.</p>`;

    document.getElementById("auditSummaryBox").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <strong style="font-size:13.5px;">✅ Resumen de Materias Activas: ${escapeHtml(ds.sourceFile)}</strong>
        <span style="font-size:11.5px;color:var(--text-muted);">${ds.pageCount} páginas verificadas</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="sem-tag">Total grupos: ${ds.audit.totalClasses}</span>
        <span class="sem-tag">Asignaturas por categoría: ${ds.audit.uniqueSubjectsByCategory}</span>
        <span class="sem-tag">Nombres únicos: ${ds.audit.uniqueSubjectNames}</span>
        ${modSummary}
      </div>
      <div style="font-size:12px;font-weight:700;margin-top:6px;">Notas detectadas automáticamente en la oferta:</div>
      ${anomaliesHtml}
    `;
  }

  function showPdfFormatValidationBanner(isOk, title, detailHtml) {
    const box = document.getElementById("pdfFormatValidationBox");
    if (!box) return;
    box.style.display = "block";
    box.className = `v-banner ${isOk ? "info" : "error"}`;
    box.style.borderColor = isOk ? "var(--success-border)" : "var(--danger-border)";
    box.style.background = isOk ? "var(--success-soft)" : "var(--danger-soft)";
    box.style.color = isOk ? "var(--success)" : "var(--danger)";
    box.innerHTML = `
      <span>${isOk ? "✅" : "⛔"}</span>
      <div>
        <strong>${escapeHtml(title)}</strong>
        <div style="margin-top:3px;font-size:12px;color:var(--text-main);">${detailHtml}</div>
      </div>
    `;
  }

  async function handlePdfUpload(file) {
    if (!file) return;
    const periodo = document.getElementById("inputPeriodoPdf").value.trim();
    const programa = document.getElementById("inputProgramaPdf").value.trim() || "Horario";
    const dropzone = document.getElementById("pdfDropzone");
    const origHtml = dropzone.innerHTML;
    dropzone.innerHTML = `<h4>⏳ Validando formato y leyendo materias de "${escapeHtml(file.name)}"...</h4><p>Verificando columnas oficiales, horarios, días y modalidades...</p>`;

    try {
      const newDs = await window.SchedulePdfParser.parsePdfFile(file, { periodo, programa });
      state.datasets.push(newDs);
      state.activeDatasetId = newDs.id;
      ensurePlansForDataset(newDs.id);
      saveState();
      populateFilterDropdowns();
      renderAll();
      renderPdfModal();

      const colsCount = newDs.formatValidation?.detectedColumns?.length || 11;
      showPdfFormatValidationBanner(
        true,
        `Formato oficial válido — "${file.name}"`,
        `Se verificaron correctamente <b>${colsCount} columnas</b> (Semestre, Asignatura, Nº Clase, días Lun–Dom y Modalidad) en <b>${newDs.pageCount} página(s)</b>: se cargaron <b>${newDs.audit.uniqueSubjectsByCategory} materias</b> (${newDs.audit.totalClasses} grupos disponibles).`
      );
      showToast(
        `Formato válido ✓ Se cargaron ${newDs.audit.uniqueSubjectsByCategory} materias (${newDs.audit.totalClasses} grupos).`,
        "success"
      );
    } catch (err) {
      const msg = err.message || "El archivo no tiene un formato de horarios compatible.";
      showPdfFormatValidationBanner(
        false,
        `El archivo "${file.name}" no tiene el formato esperado`,
        escapeHtml(msg)
      );
      document.getElementById("pdfModal").classList.add("open");
      renderPdfModal();
      showToast(msg, "error");
    } finally {
      dropzone.innerHTML = origHtml;
      bindDropzoneInput();
    }
  }

  function bindDropzoneInput() {
    const input = document.getElementById("inputPdfFile");
    if (input) {
      input.onchange = (e) => {
        if (e.target.files && e.target.files[0]) {
          handlePdfUpload(e.target.files[0]);
        }
      };
    }
  }

  // --- AUTO-GENERADOR DE COMBINACIONES SIN CRUCES ---
  function renderAutoGenSubjectsList() {
    const ds = getActiveDataset();
    const q = normalize(document.getElementById("autoGenFilterInput").value);
    const listEl = document.getElementById("autoGenSubjectsList");

    const subjectMap = new Map();
    for (const c of ds.classes) {
      if (!subjectMap.has(c.subjectKey)) {
        subjectMap.set(c.subjectKey, {
          subjectKey: c.subjectKey,
          subjectNameNorm: c.subjectNameNorm,
          semestre: c.semestre,
          asignatura: c.asignatura,
          groups: []
        });
      }
      subjectMap.get(c.subjectKey).groups.push(c);
    }

    const subjects = Array.from(subjectMap.values()).sort(
      (a, b) =>
        semesterSortWeight(a.semestre) - semesterSortWeight(b.semestre) ||
        a.asignatura.localeCompare(b.asignatura)
    );

    document.getElementById("autoGenSelectedCount").textContent = String(state.autoGenSelectedSubjects.size);

    listEl.innerHTML = subjects
      .filter((s) => !q || normalize(`${s.asignatura} ${s.semestre}`).includes(q))
      .map((s) => {
        const checked = state.autoGenSelectedSubjects.has(s.subjectKey) ? "checked" : "";
        const validCount = s.groups.filter((g) => g.hasSchedule).length;
        return `
          <label class="autogen-subj-item">
            <input type="checkbox" data-autogen-subj="${escapeHtml(s.subjectKey)}" ${checked} />
            <div style="flex:1;min-width:0;">
              <div style="font-weight:700;">${escapeHtml(s.asignatura)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(formatSemestreShort(s.semestre))} • ${validCount} grupo(s)</div>
            </div>
          </label>
        `;
      })
      .join("");
  }

  function scoreCombination(combo, pref) {
    const campusDays = new Set();
    let gapHours = 0;
    let saturdayCampusHours = 0;
    let morningHours = 0;
    let eveningHours = 0;
    let transitionPenalties = 0;

    for (const d of DAYS) {
      const daySess = [];
      for (const cls of combo) {
        for (const s of cls.sessions) {
          if (s.day === d && !s.isEarlyMorning) {
            daySess.push({ ...s, cls });
            const dur = s.end - s.start;
            if (isCampusModality(cls.modalidad, s)) {
              campusDays.add(d);
              if (d === "Sab" || d === "Dom") saturdayCampusHours += dur;
            }
            if (s.end <= 18) morningHours += dur;
            if (s.start >= 18) eveningHours += dur;
          }
        }
      }
      daySess.sort((a, b) => a.start - b.start);
      for (let i = 0; i + 1 < daySess.length; i++) {
        const gap = daySess[i + 1].start - daySess[i].end;
        if (gap > 0) gapHours += gap;
        if (gap === 0) {
          const c1 = isCampusModality(daySess[i].cls.modalidad, daySess[i]);
          const c2 = isCampusModality(daySess[i + 1].cls.modalidad, daySess[i + 1]);
          const r1 = isRemoteModality(daySess[i].cls.modalidad);
          const r2 = isRemoteModality(daySess[i + 1].cls.modalidad);
          if ((c1 && r2) || (r1 && c2)) transitionPenalties++;
        }
      }
    }

    let score = 1000 - transitionPenalties * 40;
    if (pref === "compact") {
      score -= gapHours * 18 + campusDays.size * 22;
    } else if (pref === "min_campus") {
      score -= campusDays.size * 60 + gapHours * 8;
    } else if (pref === "no_saturday") {
      score -= saturdayCampusHours * 80 + campusDays.size * 15 + gapHours * 8;
    } else if (pref === "morning") {
      score += morningHours * 12 - eveningHours * 20 - gapHours * 8;
    } else if (pref === "evening") {
      score += eveningHours * 15 + saturdayCampusHours * 10 - morningHours * 12 - gapHours * 6;
    }
    return { score, campusDaysCount: campusDays.size, gapHours, saturdayCampusHours, transitionPenalties };
  }

  function runAutoGenerator() {
    const ds = getActiveDataset();
    const plan = getActivePlanObj();
    const resultsEl = document.getElementById("autoGenResults");
    const pref = document.getElementById("autoGenPref").value;

    const selectedKeys = Array.from(state.autoGenSelectedSubjects);
    if (selectedKeys.length === 0) {
      resultsEl.innerHTML = `<div class="empty-state">Marca al menos 1 asignatura para generar horarios.</div>`;
      return;
    }

    // Construir lista de opciones por materia (filtrando grupos sin horario o que choquen con horas bloqueadas)
    const subjectBuckets = [];
    const seenSubjNames = new Set();
    for (const sk of selectedKeys) {
      const groups = ds.classes.filter((c) => c.subjectKey === sk);
      if (groups.length === 0) continue;
      if (seenSubjNames.has(groups[0].subjectNameNorm)) {
        resultsEl.innerHTML = `<div class="empty-state" style="color:var(--danger);">Seleccionaste "${escapeHtml(groups[0].asignatura)}" en dos categorías diferentes. Desmarca una de ellas.</div>`;
        return;
      }
      seenSubjNames.add(groups[0].subjectNameNorm);

      const validGroups = groups.filter(
        (g) =>
          g.hasSchedule &&
          !g.sessions.some((s) => plan.blockedSlots.some((b) => sessionsOverlap(s, b)))
      );
      if (validGroups.length === 0) {
        resultsEl.innerHTML = `
          <div class="empty-state" style="color:var(--danger);">
            La materia <b>${escapeHtml(groups[0].asignatura)}</b> no tiene ningún grupo con horario disponible que respete tus horas bloqueadas.
          </div>`;
        return;
      }
      subjectBuckets.push({ name: groups[0].asignatura, groups: validGroups });
    }

    // Ordenar por MRV (menos grupos primero) para poda inmediata
    subjectBuckets.sort((a, b) => a.groups.length - b.groups.length);

    const validCombos = [];
    const MAX_EXPLORED_SOLUTIONS = 2500;
    const chosen = [];
    const occupiedSessions = [];

    function backtrack(idx) {
      if (validCombos.length >= MAX_EXPLORED_SOLUTIONS) return;
      if (idx === subjectBuckets.length) {
        const copy = chosen.slice();
        const metrics = scoreCombination(copy, pref);
        validCombos.push({ classes: copy, ...metrics });
        return;
      }
      const bucket = subjectBuckets[idx];
      for (const grp of bucket.groups) {
        let clash = false;
        for (const s of grp.sessions) {
          for (const occ of occupiedSessions) {
            if (sessionsOverlap(s, occ)) {
              clash = true;
              break;
            }
          }
          if (clash) break;
        }
        if (!clash) {
          chosen.push(grp);
          for (const s of grp.sessions) occupiedSessions.push(s);
          backtrack(idx + 1);
          for (let k = 0; k < grp.sessions.length; k++) occupiedSessions.pop();
          chosen.pop();
        }
      }
    }

    backtrack(0);

    if (validCombos.length === 0) {
      resultsEl.innerHTML = `
        <div class="empty-state" style="color:var(--danger);">
          <b>0 combinaciones posibles sin cruce</b> entre las ${subjectBuckets.length} materias seleccionadas.
          Prueba desmarcando alguna materia o cambiando una electiva.
        </div>`;
      return;
    }

    validCombos.sort((a, b) => b.score - a.score);
    const topCombos = validCombos.slice(0, 15);

    resultsEl.innerHTML =
      `<div style="font-size:11.5px;color:var(--success);font-weight:700;">
        ✓ Se encontraron ${validCombos.length}${validCombos.length >= MAX_EXPLORED_SOLUTIONS ? "+" : ""} horarios válidos sin cruces (mostrando top ${topCombos.length}):
      </div>` +
      topCombos
        .map((cmb, i) => {
          const codes = cmb.classes.map((c) => c.clase).join(", ");
          const details = cmb.classes
            .map((c) => `<span class="session-chip" style="font-size:10.8px;"><b>${escapeHtml(c.clase)}</b> ${escapeHtml(c.asignatura)}</span>`)
            .join(" ");
          return `
            <div class="combo-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>Opción #${i + 1} • ${cmb.campusDaysCount} días campus • ${cmb.gapHours}h huecos</strong>
                <button type="button" class="btn btn-sm btn-primary" data-apply-combo="${escapeHtml(codes)}">
                  Aplicar a Plan ${escapeHtml(state.activePlan)}
                </button>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;">${details}</div>
              ${
                cmb.transitionPenalties > 0
                  ? `<div style="font-size:11px;color:var(--warning);">⚠️ Incluye ${cmb.transitionPenalties} cambio(s) seguido(s) Presencial ↔ Virtual</div>`
                  : ""
              }
            </div>
          `;
        })
        .join("");
  }

  // --- EVENTOS GLOBALES ---
  function bindEvents() {
    // Buscador
    const searchInput = document.getElementById("searchInput");
    const btnClearSearch = document.getElementById("btnClearSearch");
    searchInput.addEventListener("input", () => {
      state.filters.search = searchInput.value;
      btnClearSearch.style.display = searchInput.value ? "block" : "none";
      renderCatalog();
    });
    btnClearSearch.addEventListener("click", () => {
      searchInput.value = "";
      state.filters.search = "";
      btnClearSearch.style.display = "none";
      renderCatalog();
    });

    // Filtros
    document.getElementById("filterSemestre").addEventListener("change", (e) => {
      state.filters.semestre = e.target.value;
      renderCatalog();
    });
    document.getElementById("filterModalidad").addEventListener("change", (e) => {
      state.filters.modalidad = e.target.value;
      renderCatalog();
    });
    document.getElementById("dayFilterBar").addEventListener("click", (e) => {
      const chip = e.target.closest(".day-chip");
      if (!chip) return;
      const d = chip.dataset.day;
      if (state.filters.days.has(d)) state.filters.days.delete(d);
      else state.filters.days.add(d);
      chip.classList.toggle("active", state.filters.days.has(d));
      renderCatalog();
    });
    document.getElementById("chkOnlyCompatible").addEventListener("change", (e) => {
      state.filters.onlyCompatible = e.target.checked;
      renderCatalog();
    });
    document.getElementById("chkOnlyEnrolled").addEventListener("change", (e) => {
      state.filters.onlyEnrolled = e.target.checked;
      renderCatalog();
    });
    document.getElementById("btnResetFilters").addEventListener("click", () => {
      state.filters.search = "";
      state.filters.semestre = "ALL";
      state.filters.modalidad = "ALL";
      state.filters.days.clear();
      state.filters.onlyCompatible = false;
      state.filters.onlyEnrolled = false;
      searchInput.value = "";
      btnClearSearch.style.display = "none";
      document.getElementById("filterSemestre").value = "ALL";
      document.getElementById("filterModalidad").value = "ALL";
      document.getElementById("chkOnlyCompatible").checked = false;
      document.getElementById("chkOnlyEnrolled").checked = false;
      document.querySelectorAll(".day-chip").forEach((c) => c.classList.remove("active"));
      renderCatalog();
    });

    document.getElementById("btnToggleExpandAll").addEventListener("click", (e) => {
      state.expandAll = !state.expandAll;
      if (!state.expandAll) state.expandedSubjects.clear();
      e.currentTarget.textContent = state.expandAll ? "Contraer todo" : "Expandir todo";
      renderCatalog();
    });

    // Interacciones en catálogo (acordeón, inscripción y previsualización hover)
    const catalogList = document.getElementById("catalogList");
    catalogList.addEventListener("click", (e) => {
      const enrollBtn = e.target.closest("[data-enroll]");
      if (enrollBtn) {
        e.stopPropagation();
        toggleEnrollClass(enrollBtn.dataset.enroll);
        return;
      }
      const hdr = e.target.closest("[data-toggle-subj]");
      if (hdr) {
        const key = hdr.dataset.toggleSubj;
        const card = hdr.closest(".subject-card");
        const isCurrentlyCollapsed = card.classList.contains("collapsed");
        if (isCurrentlyCollapsed) state.expandedSubjects.add(key);
        else state.expandedSubjects.delete(key);
        card.classList.toggle("collapsed");
        const arrow = hdr.querySelector(".subject-counts span:last-child");
        if (arrow) arrow.textContent = card.classList.contains("collapsed") ? "▼" : "▲";
      }
    });

    catalogList.addEventListener("mouseover", (e) => {
      const grpEl = e.target.closest("[data-preview-id]");
      const newId = grpEl ? grpEl.dataset.previewId : null;
      if (newId !== state.hoveredClassId) {
        state.hoveredClassId = newId;
        renderCalendar(analyzeActiveSchedule());
      }
    });

    catalogList.addEventListener("mouseleave", () => {
      if (state.hoveredClassId !== null) {
        state.hoveredClassId = null;
        renderCalendar(analyzeActiveSchedule());
      }
    });

    // Cambio de Plan A / B / C
    document.querySelectorAll(".plan-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activePlan = tab.dataset.plan;
        saveState();
        renderAll();
      });
    });

    // Switch permitir cruces en borrador y vista compacta
    document.getElementById("chkAllowConflicts").addEventListener("change", (e) => {
      state.allowConflicts = e.target.checked;
      renderAll();
    });

    document.getElementById("btnCompactToggle").addEventListener("click", () => {
      state.compactCalendar = !state.compactCalendar;
      applyCompactMode();
      saveState();
      renderCalendar(analyzeActiveSchedule());
    });

    // Vaciar plan / desbloquear horas
    document.getElementById("btnClearPlan").addEventListener("click", () => {
      const plan = getActivePlanObj();
      if (plan.classIds.length === 0) return;
      plan.classIds = [];
      saveState();
      renderAll();
      showToast(`Plan ${state.activePlan} vaciado.`);
    });

    document.getElementById("btnClearBlocked").addEventListener("click", () => {
      const plan = getActivePlanObj();
      plan.blockedSlots = [];
      saveState();
      renderAll();
      showToast("Horas personales bloqueadas eliminadas.");
    });

    // Clics en calendario y tabla de inscritos
    document.addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-remove-class]");
      if (rmBtn) {
        e.stopPropagation();
        toggleEnrollClass(rmBtn.dataset.removeClass);
        return;
      }
      const unblk = e.target.closest("[data-unblock-day]");
      if (unblk) {
        toggleBlockedSlot(unblk.dataset.unblockDay, parseInt(unblk.dataset.unblockHour, 10));
        return;
      }
      const cell = e.target.closest(".hour-cell");
      if (cell) {
        toggleBlockedSlot(cell.dataset.day, parseInt(cell.dataset.hour, 10));
      }
    });

    // Copiar códigos Nº Clase
    document.getElementById("btnCopyCodes").addEventListener("click", async () => {
      const enrolled = getEnrolledClasses();
      if (enrolled.length === 0) {
        showToast("Aún no tienes materias seleccionadas para copiar.", "error");
        return;
      }
      const ds = getActiveDataset();
      const lines = [
        `Horario ${ds.periodo} (Plan ${state.activePlan}) — ${enrolled.length} materias:`,
        ...enrolled.map(
          (c) =>
            `Nº Clase ${c.clase} | ${c.asignatura} (${c.modalidad}) | ${
              c.hasSchedule ? c.sessions.map(formatSession).join(", ") : "Sin hora"
            }`
        ),
        `Códigos rápidos: ${enrolled.map((c) => c.clase).join(", ")}`
      ];
      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        showToast("Códigos Nº Clase y resumen copiados al portapapeles.", "success");
      } catch (_e) {
        prompt("Copia tus códigos Nº Clase:", enrolled.map((c) => c.clase).join(", "));
      }
    });

    // Re-ajustar alturas de bloques si el usuario usa Ctrl + P manualmente
    window.addEventListener("beforeprint", () => renderCalendar(analyzeActiveSchedule()));
    window.addEventListener("afterprint", () => renderCalendar(analyzeActiveSchedule()));

    // Descargar PDF automático (calendario horizontal + resumen de matrícula) y Tema
    document.getElementById("btnDownloadPdf").addEventListener("click", () => {
      const plan = getActivePlanObj();
      const analysis = analyzeActiveSchedule();
      if (analysis.enrolled.length === 0 && plan.blockedSlots.length === 0) {
        showToast(`Agrega al menos una materia al Plan ${state.activePlan} antes de descargar el PDF.`, "error");
        return;
      }
      try {
        const res = window.SchedulePdfExporter.downloadSchedulePdf({
          dataset: getActiveDataset(),
          planKey: state.activePlan,
          plan,
          analysis
        });
        showToast(`PDF descargado: ${res.fileName} (calendario + resumen de matrícula).`, "success");
      } catch (err) {
        showToast(err?.message || "No se pudo generar el PDF.", "error");
      }
    });
    document.getElementById("btnThemeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Exportar / Importar Workspace Completo en JSON (Catálogo de materias + Planes A/B/C + Horas bloqueadas)
    function exportFullWorkspaceJson() {
      const ds = getActiveDataset();
      const customDatasets = state.datasets.filter((d) => !d.isBuiltIn);
      const payload = {
        formatType: "horario-planner-workspace",
        formatVersion: 2,
        exportedAt: new Date().toISOString(),
        activeDatasetId: ds.id,
        activePlan: state.activePlan,
        // Incluye siempre el dataset activo completo (materias, códigos Nº Clase, horarios y modalidades)
        // para que al abrir la web en GitHub Pages desde cualquier equipo restaure tanto las materias como los planes
        activeDataset: ds,
        customDatasets,
        plansByDataset: state.plansByDataset,
        // Compatibilidad directa también en raíz para el dataset activo
        plans: state.plansByDataset[ds.id],
        preferences: {
          theme: state.theme,
          compactCalendar: state.compactCalendar,
          autoGenSelectedSubjects: Array.from(state.autoGenSelectedSubjects)
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const slug = normalize(`${ds.programa || "horario"}-${ds.periodo || "sesion"}`)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      a.href = url;
      a.download = `${slug || "mi-horario"}.json`;
      a.click();
      URL.revokeObjectURL(url);

      state.hasUnsavedJsonChanges = false;
      updateUnsavedIndicator();
      showToast(
        "Sesión descargada: incluye tus materias disponibles y tus Planes A, B y C.",
        "success"
      );
    }

    async function importWorkspaceJsonFile(file) {
      if (!file) return;
      try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);

        // Formato v2 completo (incluye catálogo(s) de materias + todos los Planes A/B/C)
        if (parsed.formatVersion >= 2 || parsed.activeDataset || Array.isArray(parsed.customDatasets)) {
          const builtIn = window.DEFAULT_SCHEDULE_DATASET;
          const nextDatasets = [builtIn];
          const seenIds = new Set([builtIn.id]);

          const incomingDatasets = [];
          if (Array.isArray(parsed.customDatasets)) incomingDatasets.push(...parsed.customDatasets);
          if (parsed.activeDataset && Array.isArray(parsed.activeDataset.classes)) {
            incomingDatasets.push(parsed.activeDataset);
          }

          for (const d of incomingDatasets) {
            if (!d || !d.id || !Array.isArray(d.classes)) continue;
            if (!seenIds.has(d.id)) {
              seenIds.add(d.id);
              nextDatasets.push({ ...d, isBuiltIn: false });
            }
          }

          state.datasets = nextDatasets;
          for (const d of state.datasets) ensurePlansForDataset(d.id);

          if (parsed.plansByDataset && typeof parsed.plansByDataset === "object") {
            for (const [dsId, plans] of Object.entries(parsed.plansByDataset)) {
              const dsRef = state.datasets.find((x) => x.id === dsId);
              const validIds = dsRef ? new Set(dsRef.classes.map((c) => String(c.id))) : null;
              ensurePlansForDataset(dsId);
              for (const p of ["A", "B", "C"]) {
                if (plans && plans[p]) {
                  const rawIds = Array.isArray(plans[p].classIds) ? plans[p].classIds.map(String) : [];
                  state.plansByDataset[dsId][p] = {
                    classIds: validIds ? rawIds.filter((id) => validIds.has(id)) : rawIds,
                    blockedSlots: Array.isArray(plans[p].blockedSlots) ? plans[p].blockedSlots : []
                  };
                }
              }
            }
          }

          if (parsed.activeDatasetId && state.datasets.some((d) => d.id === parsed.activeDatasetId)) {
            state.activeDatasetId = parsed.activeDatasetId;
          } else if (parsed.activeDataset?.id && state.datasets.some((d) => d.id === parsed.activeDataset.id)) {
            state.activeDatasetId = parsed.activeDataset.id;
          }

          if (["A", "B", "C"].includes(parsed.activePlan)) {
            state.activePlan = parsed.activePlan;
          }

          if (parsed.preferences && typeof parsed.preferences === "object") {
            if (parsed.preferences.theme === "dark" || parsed.preferences.theme === "light") {
              state.theme = parsed.preferences.theme;
              applyTheme();
            }
            if (typeof parsed.preferences.compactCalendar === "boolean") {
              state.compactCalendar = parsed.preferences.compactCalendar;
              applyCompactMode();
            }
            if (Array.isArray(parsed.preferences.autoGenSelectedSubjects)) {
              state.autoGenSelectedSubjects = new Set(parsed.preferences.autoGenSelectedSubjects);
            }
          }

          saveState(false);
          state.hasUnsavedJsonChanges = false;
          updateUnsavedIndicator();
          populateFilterDropdowns();
          renderAll();
          const activeDs = getActiveDataset();
          const totalEnrolledAllPlans = ["A", "B", "C"].reduce(
            (acc, p) => acc + (state.plansByDataset[activeDs.id]?.[p]?.classIds?.length || 0),
            0
          );
          showToast(
            `Sesión restaurada: ${activeDs.classes.length} grupos disponibles y Planes A/B/C (${totalEnrolledAllPlans} selecciones).`,
            "success"
          );
          return;
        }

        // Compatibilidad con formato JSON anterior (v1: solo { plans })
        if (parsed.plans && typeof parsed.plans === "object") {
          const ds = getActiveDataset();
          const validIds = new Set(ds.classes.map((c) => String(c.id)));
          for (const p of ["A", "B", "C"]) {
            if (parsed.plans[p]) {
              state.plansByDataset[ds.id][p] = {
                classIds: (parsed.plans[p].classIds || []).map(String).filter((id) => validIds.has(id)),
                blockedSlots: Array.isArray(parsed.plans[p].blockedSlots) ? parsed.plans[p].blockedSlots : []
              };
            }
          }
          saveState(false);
          state.hasUnsavedJsonChanges = false;
          updateUnsavedIndicator();
          renderAll();
          showToast("Planes A, B y C importados correctamente.", "success");
          return;
        }

        throw new Error("Formato no reconocido");
      } catch (_err) {
        showToast("El archivo seleccionado no corresponde a una sesión guardada válida.", "error");
      }
    }

    document.getElementById("btnExportPlanJson").addEventListener("click", exportFullWorkspaceJson);
    document.getElementById("btnTopExportJson").addEventListener("click", exportFullWorkspaceJson);

    document.getElementById("inputImportJson").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (file) await importWorkspaceJsonFile(file);
      e.target.value = "";
    });

    document.getElementById("inputTopImportJson").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (file) await importWorkspaceJsonFile(file);
      e.target.value = "";
    });

    document.getElementById("btnResetSession").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      const builtIn = window.DEFAULT_SCHEDULE_DATASET;
      state.datasets = [builtIn];
      state.activeDatasetId = builtIn.id;
      state.activePlan = "A";
      state.plansByDataset = {};
      ensurePlansForDataset(builtIn.id);
      state.autoGenSelectedSubjects.clear();
      state.hasUnsavedJsonChanges = false;
      updateUnsavedIndicator();
      populateFilterDropdowns();
      renderAll();
      showToast("Sesión del navegador reiniciada al catálogo base.", "info");
    });

    // Drag & Drop global en toda la ventana para soltar rápidamente el archivo .json o un .pdf
    const winOverlay = document.getElementById("windowDropOverlay");
    let dragDepth = 0;
    window.addEventListener("dragenter", (e) => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files")) {
        dragDepth++;
        if (!document.getElementById("pdfModal").classList.contains("open")) {
          winOverlay.classList.add("active");
        }
      }
    });
    window.addEventListener("dragover", (e) => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes("Files")) {
        e.preventDefault();
      }
    });
    window.addEventListener("dragleave", () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) winOverlay.classList.remove("active");
    });
    window.addEventListener("drop", async (e) => {
      dragDepth = 0;
      winOverlay.classList.remove("active");
      if (e.target.closest("#pdfDropzone")) return; // Ya lo maneja el dropzone del modal PDF
      const file = e.dataTransfer?.files?.[0];
      if (!file) return;
      e.preventDefault();
      if (/\.json$/i.test(file.name) || file.type === "application/json") {
        await importWorkspaceJsonFile(file);
      } else if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") {
        await handlePdfUpload(file);
      }
    });

    // Modales abrir/cerrar
    document.getElementById("btnOpenPdfModal").addEventListener("click", () => {
      renderPdfModal();
      document.getElementById("pdfModal").classList.add("open");
    });

    document.getElementById("btnOpenAutoGen").addEventListener("click", () => {
      // Pre-cargar con las materias actualmente inscritas si la selección está vacía
      if (state.autoGenSelectedSubjects.size === 0) {
        for (const c of getEnrolledClasses()) {
          state.autoGenSelectedSubjects.add(c.subjectKey);
        }
      }
      renderAutoGenSubjectsList();
      document.getElementById("autoGenModal").classList.add("open");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.close).classList.remove("open");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("open");
      });
    });

    // Dropzone de PDF
    const dropzone = document.getElementById("pdfDropzone");
    dropzone.addEventListener("click", () => {
      const inp = document.getElementById("inputPdfFile");
      if (inp) inp.click();
    });
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) handlePdfUpload(file);
    });
    bindDropzoneInput();

    // Gestión de datasets guardados
    document.getElementById("savedDatasetsList").addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-activate-ds]");
      if (actBtn) {
        state.activeDatasetId = actBtn.dataset.activateDs;
        state.autoGenSelectedSubjects.clear();
        ensurePlansForDataset(state.activeDatasetId);
        saveState();
        populateFilterDropdowns();
        renderAll();
        renderPdfModal();
        showToast("Horario activo cambiado.", "success");
        return;
      }
      const delBtn = e.target.closest("[data-delete-ds]");
      if (delBtn) {
        const id = delBtn.dataset.deleteDs;
        state.datasets = state.datasets.filter((d) => d.id !== id);
        delete state.plansByDataset[id];
        if (state.activeDatasetId === id) {
          state.activeDatasetId = state.datasets[0].id;
          populateFilterDropdowns();
        }
        saveState();
        renderAll();
        renderPdfModal();
      }
    });

    // Eventos del Auto-Generador
    document.getElementById("autoGenFilterInput").addEventListener("input", renderAutoGenSubjectsList);
    document.getElementById("autoGenSubjectsList").addEventListener("change", (e) => {
      const chk = e.target.closest("[data-autogen-subj]");
      if (!chk) return;
      const sk = chk.dataset.autogenSubj;
      if (chk.checked) state.autoGenSelectedSubjects.add(sk);
      else state.autoGenSelectedSubjects.delete(sk);
      document.getElementById("autoGenSelectedCount").textContent = String(state.autoGenSelectedSubjects.size);
    });
    document.getElementById("btnAutoGenAddSem").addEventListener("click", () => {
      const sem = document.getElementById("autoGenSemQuick").value;
      const ds = getActiveDataset();
      for (const c of ds.classes) {
        if (c.semestre === sem) state.autoGenSelectedSubjects.add(c.subjectKey);
      }
      renderAutoGenSubjectsList();
    });
    document.getElementById("btnAutoGenClearSel").addEventListener("click", () => {
      state.autoGenSelectedSubjects.clear();
      renderAutoGenSubjectsList();
    });
    document.getElementById("btnRunAutoGen").addEventListener("click", runAutoGenerator);
    document.getElementById("autoGenResults").addEventListener("click", (e) => {
      const applyBtn = e.target.closest("[data-apply-combo]");
      if (!applyBtn) return;
      const ids = applyBtn.dataset.applyCombo.split(",").map((s) => s.trim()).filter(Boolean);
      const plan = getActivePlanObj();
      plan.classIds = ids;
      saveState();
      renderAll();
      document.getElementById("autoGenModal").classList.remove("open");
      showToast(`Horario aplicado al Plan ${state.activePlan} (${ids.length} materias sin cruces).`, "success");
    });
  }

  // --- INICIALIZACIÓN ---
  function init() {
    loadState();
    populateFilterDropdowns();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
