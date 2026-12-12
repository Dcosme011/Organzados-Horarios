/**
 * Generador Vectorial Nativo de PDF (PDF 1.4, sin dependencias externas)
 * Crea automáticamente un PDF horizontal (A4 Landscape) con:
 * - Página 1: Calendario semanal visual completo con colores por modalidad, franja madrugada (si aplica) y horas bloqueadas.
 * - Página 2+: Resumen ejecutivo, códigos Nº Clase para matrícula, tabla de asignaturas y alertas de validación.
 */
(function () {
  "use strict";

  const PAGE_W = 841.89; // A4 Landscape width (pt)
  const PAGE_H = 595.28; // A4 Landscape height (pt)
  const MARGIN = 28;
  const USABLE_W = PAGE_W - MARGIN * 2; // 785.89pt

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

  // Paleta de modalidades (RGB 0..1)
  const MOD_COLORS = {
    Presencial: {
      fill: [0.937, 0.965, 1.000],
      border: [0.114, 0.306, 0.847],
      text: [0.098, 0.243, 0.678]
    },
    Virtual: {
      fill: [0.925, 0.992, 0.961],
      border: [0.016, 0.471, 0.341],
      text: [0.020, 0.376, 0.275]
    },
    Mixta: {
      fill: [0.961, 0.953, 1.000],
      border: [0.427, 0.157, 0.851],
      text: [0.357, 0.129, 0.714]
    },
    Mediada: {
      fill: [0.925, 0.996, 1.000],
      border: [0.055, 0.455, 0.565],
      text: [0.055, 0.380, 0.475]
    },
    Modular: {
      fill: [1.000, 0.945, 0.949],
      border: [0.745, 0.071, 0.235],
      text: [0.620, 0.071, 0.200]
    },
    Blocked: {
      fill: [0.933, 0.945, 0.965],
      border: [0.450, 0.510, 0.600],
      text: [0.300, 0.360, 0.450]
    }
  };

  const WIN1252_MAP = {
    0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85,
    0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a,
    0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92,
    0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
    0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c,
    0x017e: 0x9e, 0x0178: 0x9f
  };

  function sanitizeForWinAnsi(str) {
    return String(str ?? "")
      .replace(/[\uFE0E\uFE0F]/g, "")
      .replace(/✓/g, "OK")
      .replace(/⛔/g, "!")
      .replace(/⚠️|⚠/g, "!")
      .replace(/↔/g, "<->")
      .replace(/→/g, "->")
      .replace(/[\u{1F000}-\u{1FFFF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Codifica una cadena en literal PDF 7-bit ASCII compatible con /WinAnsiEncoding.
   * Garantiza longitud exacta en bytes == longitud de cadena JS para calcular xref sin desfase.
   */
  function encodePdfStr(rawText) {
    const clean = sanitizeForWinAnsi(rawText);
    let out = "";
    for (let i = 0; i < clean.length; i++) {
      const cp = clean.charCodeAt(i);
      let byteVal = null;
      if (cp >= 0x20 && cp <= 0x7e) {
        byteVal = cp;
      } else if (cp >= 0xa0 && cp <= 0xff) {
        byteVal = cp;
      } else if (WIN1252_MAP[cp] !== undefined) {
        byteVal = WIN1252_MAP[cp];
      } else {
        continue;
      }

      if (byteVal === 0x5c || byteVal === 0x28 || byteVal === 0x29) {
        out += "\\" + String.fromCharCode(byteVal);
      } else if (byteVal >= 0x80) {
        out += "\\" + byteVal.toString(8).padStart(3, "0");
      } else {
        out += String.fromCharCode(byteVal);
      }
    }
    return `(${out})`;
  }

  function charWidthFactor(ch) {
    if ("ilIj.,:;|!'`".includes(ch)) return 0.28;
    if (" tfr()[]{}".includes(ch)) return 0.34;
    if ("-–/\\\"".includes(ch)) return 0.38;
    if ("mwMW".includes(ch)) return 0.84;
    if ("GOQDHNUÁÉÍÓÚÑ".includes(ch)) return 0.72;
    if (ch >= "A" && ch <= "Z") return 0.66;
    if (ch === "•") return 0.42;
    if (ch === "—") return 0.90;
    return 0.53;
  }

  function measureTextWidth(text, fontSize, isBold) {
    const clean = sanitizeForWinAnsi(text);
    let factor = 0;
    for (let i = 0; i < clean.length; i++) {
      factor += charWidthFactor(clean[i]);
    }
    return factor * fontSize * (isBold ? 1.07 : 1.0);
  }

  function wrapText(text, maxWidth, fontSize, isBold, maxLines) {
    const clean = sanitizeForWinAnsi(text);
    if (!clean) return [""];
    const words = clean.split(" ");
    const lines = [];
    let current = "";

    function pushTruncated(line) {
      let s = line;
      while (s.length > 1 && measureTextWidth(s + "...", fontSize, isBold) > maxWidth) {
        s = s.slice(0, -1);
      }
      lines.push(s.trimEnd() + "...");
    }

    for (let i = 0; i < words.length; i++) {
      let w = words[i];
      // Si una sola palabra supera el ancho máximo, partirla
      if (measureTextWidth(w, fontSize, isBold) > maxWidth) {
        if (current) {
          lines.push(current);
          current = "";
          if (maxLines && lines.length >= maxLines) {
            lines[lines.length - 1] = lines[lines.length - 1].replace(/\.*$/, "");
            pushTruncated(lines.pop());
            return lines;
          }
        }
        let chunk = "";
        for (let k = 0; k < w.length; k++) {
          if (measureTextWidth(chunk + w[k], fontSize, isBold) > maxWidth && chunk.length > 0) {
            lines.push(chunk);
            chunk = w[k];
            if (maxLines && lines.length >= maxLines) {
              pushTruncated(lines.pop());
              return lines;
            }
          } else {
            chunk += w[k];
          }
        }
        current = chunk;
        continue;
      }

      const candidate = current ? `${current} ${w}` : w;
      if (measureTextWidth(candidate, fontSize, isBold) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = w;
        if (maxLines && lines.length >= maxLines) {
          pushTruncated(lines.pop());
          return lines;
        }
      }
    }

    if (current) {
      if (maxLines && lines.length >= maxLines) {
        pushTruncated(lines.pop());
      } else {
        lines.push(current);
      }
    }
    return lines.length > 0 ? lines : [""];
  }

  function fmt(n) {
    return Number(n).toFixed(2);
  }

  function formatHour(h) {
    return `${String(h).padStart(2, "0")}:00`;
  }

  function formatSession(s) {
    const dLabel = s.day === "Mie" ? "Mié" : s.day === "Sab" ? "Sáb" : s.day;
    return `${dLabel} ${formatHour(s.start)}-${formatHour(s.end)}`;
  }

  function formatSemestreShort(sem) {
    if (/^\d+$/.test(String(sem).trim())) return `Semestre ${sem}`;
    return sem;
  }

  function getModColors(modalidad) {
    return MOD_COLORS[modalidad] || MOD_COLORS.Presencial;
  }

  function computeSideBySideColumns(blocks) {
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

  /**
   * Constructor de flujo PDF usando coordenadas top-down (topY=0 arriba de la página).
   */
  function createCanvas() {
    const ops = [];

    function rgbFill(c) {
      return `${fmt(c[0])} ${fmt(c[1])} ${fmt(c[2])} rg`;
    }
    function rgbStroke(c) {
      return `${fmt(c[0])} ${fmt(c[1])} ${fmt(c[2])} RG`;
    }

    return {
      fillRect(x, topY, w, h, color) {
        const y = PAGE_H - topY - h;
        ops.push(`q ${rgbFill(color)} ${fmt(x)} ${fmt(y)} ${fmt(w)} ${fmt(h)} re f Q`);
      },
      strokeRect(x, topY, w, h, color, lineWidth = 0.6) {
        const y = PAGE_H - topY - h;
        ops.push(`q ${fmt(lineWidth)} w ${rgbStroke(color)} ${fmt(x)} ${fmt(y)} ${fmt(w)} ${fmt(h)} re S Q`);
      },
      fillStrokeRect(x, topY, w, h, fillColor, strokeColor, lineWidth = 0.6) {
        const y = PAGE_H - topY - h;
        ops.push(
          `q ${fmt(lineWidth)} w ${rgbFill(fillColor)} ${rgbStroke(strokeColor)} ${fmt(x)} ${fmt(y)} ${fmt(w)} ${fmt(h)} re B Q`
        );
      },
      line(x1, topY1, x2, topY2, color, lineWidth = 0.5, dashed = false) {
        const y1 = PAGE_H - topY1;
        const y2 = PAGE_H - topY2;
        const dashCmd = dashed ? "[2 2] 0 d " : "";
        ops.push(`q ${fmt(lineWidth)} w ${dashCmd}${rgbStroke(color)} ${fmt(x1)} ${fmt(y1)} m ${fmt(x2)} ${fmt(y2)} l S Q`);
      },
      text(text, x, baselineTopY, fontSize, color, isBold = false, align = "left", boxWidth = 0) {
        const clean = sanitizeForWinAnsi(text);
        if (!clean) return;
        let drawX = x;
        if (align === "center" && boxWidth > 0) {
          drawX = x + Math.max(0, (boxWidth - measureTextWidth(clean, fontSize, isBold)) / 2);
        } else if (align === "right" && boxWidth > 0) {
          drawX = x + Math.max(0, boxWidth - measureTextWidth(clean, fontSize, isBold));
        }
        const y = PAGE_H - baselineTopY;
        const fontRef = isBold ? "/F2" : "/F1";
        ops.push(
          `q BT ${fontRef} ${fmt(fontSize)} Tf ${rgbFill(color)} 1 0 0 1 ${fmt(drawX)} ${fmt(y)} Tm ${encodePdfStr(clean)} Tj ET Q`
        );
      },
      wrappedText(text, x, firstBaselineTopY, maxWidth, fontSize, lineHeight, color, isBold = false, maxLines = 0) {
        const lines = wrapText(text, maxWidth, fontSize, isBold, maxLines);
        for (let i = 0; i < lines.length; i++) {
          this.text(lines[i], x, firstBaselineTopY + i * lineHeight, fontSize, color, isBold);
        }
        return lines.length;
      },
      toStreamString() {
        return ops.join("\n") + "\n";
      }
    };
  }

  function drawCommonHeader(canvas, title, subtitle, analysis, planKey) {
    const headerTop = 22;
    const headerH = 48;

    // Fondo claro + barra izquierda azul institucional
    canvas.fillStrokeRect(MARGIN, headerTop, USABLE_W, headerH, [0.945, 0.961, 0.976], [0.820, 0.860, 0.920], 0.6);
    canvas.fillRect(MARGIN, headerTop, 4.5, headerH, [0.114, 0.306, 0.847]);

    // Título y subtítulo izquierda
    canvas.text(title, MARGIN + 14, headerTop + 20, 14, [0.059, 0.090, 0.165], true);
    canvas.text(subtitle, MARGIN + 14, headerTop + 36, 8.3, [0.278, 0.333, 0.412], false);

    // Pill de estado arriba a la derecha
    const hasConflicts = analysis.activeConflicts.length > 0;
    const hasWarnings = analysis.transitionWarnings.length > 0;
    let badgeText = "SIN CRUCES";
    let badgeFill = [0.820, 0.980, 0.898];
    let badgeBorder = [0.020, 0.588, 0.412];
    let badgeFg = [0.016, 0.471, 0.341];

    if (hasConflicts) {
      badgeText = `${analysis.activeConflicts.length} CRUCE(S)`;
      badgeFill = [0.996, 0.886, 0.886];
      badgeBorder = [0.863, 0.149, 0.149];
      badgeFg = [0.725, 0.110, 0.110];
    } else if (hasWarnings) {
      badgeText = "SIN CRUCES (CON ALERTAS)";
      badgeFill = [0.996, 0.953, 0.780];
      badgeBorder = [0.851, 0.467, 0.024];
      badgeFg = [0.706, 0.325, 0.035];
    }

    const badgeW = Math.max(82, measureTextWidth(badgeText, 8, true) + 18);
    const badgeX = MARGIN + USABLE_W - badgeW - 12;
    canvas.fillStrokeRect(badgeX, headerTop + 8, badgeW, 16, badgeFill, badgeBorder, 0.7);
    canvas.text(badgeText, badgeX, headerTop + 18.8, 7.8, badgeFg, true, "center", badgeW);

    // Métricas compactas debajo del badge
    const diasTxt = analysis.campusDaysCount === 1 ? "día" : "días";
    const metricsStr =
      `Plan ${planKey}  •  ${analysis.enrolled.length} materias  •  ${analysis.totalHours}h/sem  •  ` +
      `${analysis.presencialLikeHours}h Campus (${analysis.campusDaysCount} ${diasTxt})  •  ${analysis.virtualLikeHours}h Virtual/Otras`;
    canvas.text(metricsStr, MARGIN + 300, headerTop + 37, 8, [0.278, 0.333, 0.412], false, "right", USABLE_W - 312);

    return headerTop + headerH;
  }

  function drawFooter(canvas, leftText, pageNum, totalPages) {
    const footY = PAGE_H - 18;
    canvas.line(MARGIN, PAGE_H - 30, MARGIN + USABLE_W, PAGE_H - 30, [0.85, 0.88, 0.93], 0.5);
    const maxLeftW = USABLE_W - 90;
    const clippedLeft = wrapText(leftText, maxLeftW, 7.5, false, 1)[0];
    canvas.text(clippedLeft, MARGIN, footY, 7.5, [0.392, 0.455, 0.545], false);
    canvas.text(`Página ${pageNum} de ${totalPages}`, MARGIN + USABLE_W - 85, footY, 7.5, [0.392, 0.455, 0.545], true, "right", 85);
  }

  function renderPage1Calendar(opts, totalPages) {
    const { dataset, planKey, plan, analysis, generatedAtStr } = opts;
    const c = createCanvas();

    const headerTitle = `Organizador de Horarios — Plan ${planKey}`;
    const headerSub = `Periodo: ${dataset.periodo || "Actual"}   •   Fuente: ${dataset.sourceFile || "PDF"}   •   Generado: ${generatedAtStr}`;
    let curY = drawCommonHeader(c, headerTitle, headerSub, analysis, planKey) + 8;

    // Fila de leyenda de modalidades
    const legendItems = [
      { key: "Presencial", label: "Presencial" },
      { key: "Virtual", label: "Virtual" },
      { key: "Mixta", label: "Mixta" },
      { key: "Mediada", label: "Mediada" },
      { key: "Modular", label: "Modular" }
    ];
    if (plan.blockedSlots && plan.blockedSlots.length > 0) {
      legendItems.push({ key: "Blocked", label: "Hora bloqueada" });
    }

    let legX = MARGIN;
    c.text("Modalidades:", legX, curY + 9, 8, [0.278, 0.333, 0.412], true);
    legX += 62;
    for (const item of legendItems) {
      const col = getModColors(item.key);
      c.fillStrokeRect(legX, curY + 1, 9, 9, col.fill, col.border, 0.8);
      c.text(item.label, legX + 13, curY + 8.5, 7.8, [0.200, 0.255, 0.333], false);
      legX += 18 + measureTextWidth(item.label, 7.8, false) + 12;
    }

    if (analysis.activeConflicts.length > 0) {
      c.fillStrokeRect(legX, curY + 1, 9, 9, [0.996, 0.886, 0.886], [0.863, 0.149, 0.149], 1.2);
      c.text("Cruce detectado", legX + 13, curY + 8.5, 7.8, [0.725, 0.110, 0.110], true);
    }

    curY += 16;

    // Geometría de columnas
    const gutterW = 42;
    const dayColW = (USABLE_W - gutterW) / 7;
    const gridX = MARGIN;

    // Cabecera de días
    const dayHeadH = 22;
    c.fillStrokeRect(gridX, curY, USABLE_W, dayHeadH, [0.933, 0.949, 0.976], [0.765, 0.812, 0.886], 0.6);
    c.text("HORA", gridX, curY + 14, 7.2, [0.392, 0.455, 0.545], true, "center", gutterW);
    for (let d = 0; d < DAYS.length; d++) {
      const dayCode = DAYS[d];
      const dx = gridX + gutterW + d * dayColW;
      c.line(dx, curY, dx, curY + dayHeadH, [0.765, 0.812, 0.886], 0.5);
      const hrs = analysis.hoursPerDay[dayCode] || 0;
      const label = `${DAY_NAMES_FULL[dayCode]}${hrs > 0 ? ` (${hrs}h)` : ""}`;
      c.text(label, dx, curY + 14, 8.2, [0.059, 0.090, 0.165], true, "center", dayColW);
    }
    curY += dayHeadH;

    // Banda opcional de madrugada (01:00 - 06:00)
    const earlyByDay = {};
    for (const d of DAYS) earlyByDay[d] = [];
    let maxEarlyPerDay = 0;
    for (const cls of analysis.enrolled) {
      for (const s of cls.sessions) {
        if (s.isEarlyMorning) {
          earlyByDay[s.day].push({ cls, session: s });
          if (earlyByDay[s.day].length > maxEarlyPerDay) {
            maxEarlyPerDay = earlyByDay[s.day].length;
          }
        }
      }
    }

    if (maxEarlyPerDay > 0) {
      const cardH = 24;
      const stripH = Math.max(30, maxEarlyPerDay * (cardH + 3) + 6);
      c.fillStrokeRect(gridX, curY, USABLE_W, stripH, [0.969, 0.976, 0.992], [0.765, 0.812, 0.886], 0.6);
      c.text("01-06h", gridX, curY + 13, 6.8, [0.392, 0.455, 0.545], true, "center", gutterW);
      c.text("Madrug.", gridX, curY + 22, 6.5, [0.392, 0.455, 0.545], false, "center", gutterW);

      for (let d = 0; d < DAYS.length; d++) {
        const dayCode = DAYS[d];
        const dx = gridX + gutterW + d * dayColW;
        c.line(dx, curY, dx, curY + stripH, [0.820, 0.860, 0.920], 0.5);
        const list = earlyByDay[dayCode];
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          const col = getModColors(item.cls.modalidad);
          const isConf = analysis.conflictingClassIds.has(item.cls.id);
          const bx = dx + 2.5;
          const by = curY + 3 + i * (cardH + 3);
          const bw = dayColW - 5;
          c.fillStrokeRect(
            bx, by, bw, cardH,
            col.fill,
            isConf ? [0.863, 0.149, 0.149] : col.border,
            isConf ? 1.4 : 0.6
          );
          c.fillRect(bx, by, 2.8, cardH, isConf ? [0.863, 0.149, 0.149] : col.border);
          c.text(
            `#${item.cls.clase} ${formatHour(item.session.start)}-${formatHour(item.session.end)} (${item.cls.modalidad})`,
            bx + 5, by + 9.5, 6.2, col.text, true
          );
          const titleLine = wrapText(item.cls.asignatura, bw - 8, 6.8, true, 1)[0];
          c.text(titleLine, bx + 5, by + 19.5, 6.8, [0.059, 0.090, 0.165], true);
        }
      }
      curY += stripH;
    }

    // Calcular rango horario dinámico del calendario regular (mínimo 07..22, amplía a 06 o 23 si hace falta)
    let minHour = 7;
    let maxHour = 22;
    for (const cls of analysis.enrolled) {
      for (const s of cls.sessions) {
        if (!s.isEarlyMorning) {
          if (s.start < minHour) minHour = s.start;
          if (s.end > maxHour) maxHour = s.end;
        }
      }
    }
    for (const blk of plan.blockedSlots || []) {
      if (blk.start < minHour) minHour = blk.start;
      if (blk.end > maxHour) maxHour = blk.end;
    }
    minHour = Math.max(6, minHour);
    maxHour = Math.min(23, Math.max(minHour + 1, maxHour));

    const bottomLimit = PAGE_H - 36;
    const gridH = bottomLimit - curY;
    const totalHours = maxHour - minHour;
    const hourH = gridH / totalHours;

    // Fondo y filas de horas
    c.fillStrokeRect(gridX, curY, USABLE_W, gridH, [1, 1, 1], [0.765, 0.812, 0.886], 0.6);
    c.fillRect(gridX, curY, gutterW, gridH, [0.969, 0.976, 0.992]);

    for (let h = minHour; h < maxHour; h++) {
      const idx = h - minHour;
      const rowTop = curY + idx * hourH;
      if (idx % 2 === 1) {
        c.fillRect(gridX + gutterW, rowTop, USABLE_W - gutterW, hourH, [0.988, 0.992, 0.998]);
      }
      if (idx > 0) {
        c.line(gridX, rowTop, gridX + USABLE_W, rowTop, [0.875, 0.902, 0.945], 0.4, true);
      }
      c.text(formatHour(h), gridX, rowTop + 10.5, 7.2, [0.392, 0.455, 0.545], true, "center", gutterW);
    }

    // Divisiones verticales de días y bloques horarios
    for (let d = 0; d < DAYS.length; d++) {
      const dayCode = DAYS[d];
      const dx = gridX + gutterW + d * dayColW;
      c.line(dx, curY, dx, curY + gridH, [0.800, 0.840, 0.905], 0.55);

      const dayBlocks = [];
      for (const cls of analysis.enrolled) {
        for (const s of cls.sessions) {
          if (s.day === dayCode && !s.isEarlyMorning) {
            dayBlocks.push({
              kind: "class",
              cls,
              start: Math.max(minHour, s.start),
              end: Math.min(maxHour, s.end),
              rawSession: s,
              isConflict: analysis.conflictingClassIds.has(cls.id)
            });
          }
        }
      }
      for (const blk of plan.blockedSlots || []) {
        if (blk.day === dayCode) {
          dayBlocks.push({
            kind: "blocked",
            start: Math.max(minHour, blk.start),
            end: Math.min(maxHour, blk.end)
          });
        }
      }

      computeSideBySideColumns(dayBlocks);

      for (const b of dayBlocks) {
        const colW = dayColW / (b.totalCols || 1);
        const bx = dx + (b.colIndex || 0) * colW + 2;
        const bw = Math.max(16, colW - 4);
        const by = curY + (b.start - minHour) * hourH + 1.2;
        const bh = Math.max(14, (b.end - b.start) * hourH - 2.4);

        if (b.kind === "blocked") {
          const bc = MOD_COLORS.Blocked;
          c.fillStrokeRect(bx, by, bw, bh, bc.fill, bc.border, 0.55);
          c.fillRect(bx, by, 2.8, bh, bc.border);
          c.text(
            `Bloqueado ${formatHour(b.start)}-${formatHour(b.end)}`,
            bx + 5, by + Math.min(11, bh - 3), 6.5, bc.text, true
          );
          continue;
        }

        const mc = getModColors(b.cls.modalidad);
        const borderCol = b.isConflict ? [0.863, 0.149, 0.149] : mc.border;
        c.fillStrokeRect(bx, by, bw, bh, mc.fill, borderCol, b.isConflict ? 1.4 : 0.6);
        c.fillRect(bx, by, 3, bh, borderCol);

        const padX = 5.5;
        const textMaxW = Math.max(10, bw - padX - 3);
        const topCode = bw < 68
          ? `#${b.cls.clase} ${String(b.rawSession.start).padStart(2, "0")}-${String(b.rawSession.end).padStart(2, "0")}h`
          : `#${b.cls.clase} • ${formatHour(b.rawSession.start)}-${formatHour(b.rawSession.end)}`;
        const topFontSize = bw < 68 ? 5.9 : 6.6;
        c.text(
          wrapText(topCode, textMaxW, topFontSize, true, 1)[0],
          bx + padX, by + 9.2, topFontSize, b.isConflict ? [0.725, 0.110, 0.110] : mc.text, true
        );

        const availTitleH = bh - 12 - (bh >= 34 ? 10 : 2);
        const titleFontSize = bw < 68 ? 6.6 : 7.4;
        const maxTitleLines = Math.max(1, Math.min(3, Math.floor(availTitleH / 8.5)));
        const linesDrawn = c.wrappedText(
          b.cls.asignatura,
          bx + padX,
          by + 18.2,
          textMaxW,
          titleFontSize,
          8.4,
          [0.059, 0.090, 0.165],
          true,
          maxTitleLines
        );

        if (bh >= 34 && by + 18.2 + linesDrawn * 8.4 <= by + bh - 3) {
          const metaStr = bw < 68 ? b.cls.modalidad : `${b.cls.modalidad} • Sem. ${b.cls.semestre}`;
          c.text(
            wrapText(metaStr, textMaxW, 6.2, false, 1)[0],
            bx + padX,
            by + bh - 4.2,
            6.2,
            mc.text,
            false
          );
        }
      }
    }

    const codesList = analysis.enrolled.map((x) => x.clase).join(", ");
    const footLeft = codesList
      ? `Códigos Nº Clase (Plan ${planKey}): ${codesList}`
      : `Plan ${planKey} sin asignaturas inscritas`;
    drawFooter(c, footLeft, 1, totalPages);
    return c.toStreamString();
  }

  function renderSummaryPages(opts) {
    const { dataset, planKey, plan, analysis, generatedAtStr } = opts;
    const pages = [];

    function startNewSummaryPage(isFirstSummaryPage) {
      const c = createCanvas();
      const title = isFirstSummaryPage
        ? `Resumen de Matrícula y Validación — Plan ${planKey}`
        : `Resumen de Matrícula (continuación) — Plan ${planKey}`;
      const sub = `Periodo: ${dataset.periodo || "Actual"}   •   Fuente: ${dataset.sourceFile || "PDF"}   •   Generado: ${generatedAtStr}`;
      const y = drawCommonHeader(c, title, sub, analysis, planKey) + 12;
      return { c, y };
    }

    let { c, y: curY } = startNewSummaryPage(true);

    // 4 Tarjetas KPI
    const cardGap = 10;
    const cardW = (USABLE_W - cardGap * 3) / 4;
    const cardH = 44;

    const kpis = [
      {
        label: "Estado del Horario",
        val: analysis.activeConflicts.length > 0
          ? `${analysis.activeConflicts.length} cruce(s)`
          : analysis.transitionWarnings.length > 0
          ? "Sin cruces (con alertas)"
          : "Sin cruces (Válido)",
        sub: analysis.activeConflicts.length > 0
          ? "Revisar choques abajo"
          : "Listo para inscripción",
        accent: analysis.activeConflicts.length > 0
          ? [0.863, 0.149, 0.149]
          : analysis.transitionWarnings.length > 0
          ? [0.851, 0.467, 0.024]
          : [0.020, 0.588, 0.412]
      },
      {
        label: "Materias y Carga Horaria",
        val: `${analysis.enrolled.length} asignaturas`,
        sub: `${analysis.totalHours} horas semanales totales`,
        accent: [0.114, 0.306, 0.847]
      },
      {
        label: "Balance de Modalidad",
        val: `${analysis.presencialLikeHours}h Campus`,
        sub: `${analysis.virtualLikeHours}h Virtual / Mediada / Madrug.`,
        accent: [0.427, 0.157, 0.851]
      },
      {
        label: "Asistencia y Huecos",
        val: `${analysis.campusDaysCount} ${analysis.campusDaysCount === 1 ? "día" : "días"} campus`,
        sub: `${analysis.totalGapHours}h en huecos entre clases`,
        accent: [0.055, 0.455, 0.565]
      }
    ];

    for (let i = 0; i < kpis.length; i++) {
      const k = kpis[i];
      const kx = MARGIN + i * (cardW + cardGap);
      c.fillStrokeRect(kx, curY, cardW, cardH, [1, 1, 1], [0.820, 0.860, 0.920], 0.6);
      c.fillRect(kx, curY, 3.5, cardH, k.accent);
      c.text(k.label, kx + 10, curY + 12.5, 7.6, [0.392, 0.455, 0.545], true);
      c.text(wrapText(k.val, cardW - 14, 11.5, true, 1)[0], kx + 10, curY + 26.5, 11.5, [0.059, 0.090, 0.165], true);
      c.text(wrapText(k.sub, cardW - 14, 7.5, false, 1)[0], kx + 10, curY + 38, 7.5, [0.278, 0.333, 0.412], false);
    }
    curY += cardH + 10;

    // Caja destacada de Códigos Nº Clase listos para inscripción
    const codesText = analysis.enrolled.length > 0
      ? `Códigos Nº Clase listos para matrícula (${analysis.enrolled.length}):  ${analysis.enrolled.map((x) => x.clase).join(", ")}`
      : "No hay asignaturas inscritas en este plan.";
    const codeLines = wrapText(codesText, USABLE_W - 20, 8.8, true, 3);
    const codeBoxH = Math.max(24, codeLines.length * 12 + 10);
    c.fillStrokeRect(MARGIN, curY, USABLE_W, codeBoxH, [0.918, 0.953, 1.000], [0.576, 0.773, 0.992], 0.7);
    c.wrappedText(codesText, MARGIN + 10, curY + 14.5, USABLE_W - 20, 8.8, 12, [0.098, 0.243, 0.678], true, 3);
    curY += codeBoxH + 12;

    // Tabla de asignaturas inscritas
    const cols = [
      { title: "Nº Clase", w: 58 },
      { title: "Semestre / Categoría", w: 122 },
      { title: "Nombre Asignatura", w: 210 },
      { title: "Horario Asignado", w: 185 },
      { title: "Horas", w: 42 },
      { title: "Modalidad", w: 78 },
      { title: "Estado", w: 90.89 }
    ];

    function drawTableHeader(canvasRef, topY) {
      const thH = 21;
      canvasRef.fillStrokeRect(MARGIN, topY, USABLE_W, thH, [0.933, 0.949, 0.976], [0.765, 0.812, 0.886], 0.6);
      let tx = MARGIN;
      for (let i = 0; i < cols.length; i++) {
        if (i > 0) canvasRef.line(tx, topY, tx, topY + thH, [0.800, 0.840, 0.905], 0.5);
        canvasRef.text(cols[i].title, tx + 6, topY + 13.5, 7.8, [0.278, 0.333, 0.412], true);
        tx += cols[i].w;
      }
      return topY + thH;
    }

    if (analysis.enrolled.length > 0) {
      curY = drawTableHeader(c, curY);

      for (let r = 0; r < analysis.enrolled.length; r++) {
        const cls = analysis.enrolled[r];
        const semTxt = formatSemestreShort(cls.semestre);
        const schedTxt = cls.hasSchedule
          ? cls.sessions.map(formatSession).join(", ")
          : "Sin horario asignado en PDF";
        const hasConf = analysis.conflictingClassIds.has(cls.id);
        const statusTxt = hasConf
          ? "En cruce (!)"
          : !cls.hasSchedule
          ? "Sin hora (!)"
          : "Válida (OK)";

        const semLines = wrapText(semTxt, cols[1].w - 10, 7.8, false, 3);
        const nameLines = wrapText(cls.asignatura, cols[2].w - 10, 8.0, true, 3);
        const schedLines = wrapText(schedTxt, cols[3].w - 10, 7.8, false, 3);
        const maxRowLines = Math.max(1, semLines.length, nameLines.length, schedLines.length);
        const rowH = Math.max(20, maxRowLines * 10.5 + 8);

        if (curY + rowH > PAGE_H - 42) {
          pages.push(c);
          ({ c, y: curY } = startNewSummaryPage(false));
          curY = drawTableHeader(c, curY);
        }

        const bg = r % 2 === 1 ? [0.980, 0.986, 0.996] : [1, 1, 1];
        c.fillStrokeRect(MARGIN, curY, USABLE_W, rowH, bg, [0.840, 0.875, 0.930], 0.45);

        let rx = MARGIN;
        for (let ci = 1; ci < cols.length; ci++) {
          rx += cols[ci - 1].w;
          c.line(rx, curY, rx, curY + rowH, [0.875, 0.902, 0.945], 0.45);
        }

        let cx = MARGIN;
        // Col 0: Nº Clase
        c.text(cls.clase, cx + 6, curY + 13, 8.4, [0.012, 0.412, 0.631], true);
        cx += cols[0].w;
        // Col 1: Semestre
        c.wrappedText(semTxt, cx + 5, curY + 12.5, cols[1].w - 10, 7.8, 10.2, [0.278, 0.333, 0.412], false, 3);
        cx += cols[1].w;
        // Col 2: Asignatura
        c.wrappedText(cls.asignatura, cx + 5, curY + 12.5, cols[2].w - 10, 8.0, 10.2, [0.059, 0.090, 0.165], true, 3);
        cx += cols[2].w;
        // Col 3: Horario
        c.wrappedText(schedTxt, cx + 5, curY + 12.5, cols[3].w - 10, 7.8, 10.2, [0.200, 0.255, 0.333], false, 3);
        cx += cols[3].w;
        // Col 4: Horas
        c.text(`${cls.totalHours}h`, cx, curY + 13, 8.0, [0.200, 0.255, 0.333], true, "center", cols[4].w);
        cx += cols[4].w;
        // Col 5: Modalidad
        const mc = getModColors(cls.modalidad);
        c.text(cls.modalidad, cx + 6, curY + 13, 7.8, mc.text, true);
        cx += cols[5].w;
        // Col 6: Estado
        const stColor = hasConf
          ? [0.725, 0.110, 0.110]
          : !cls.hasSchedule
          ? [0.706, 0.325, 0.035]
          : [0.016, 0.471, 0.341];
        c.text(statusTxt, cx + 6, curY + 13, 7.8, stColor, true);

        curY += rowH;
      }
      curY += 12;
    }

    // Bloques de alertas y horas bloqueadas
    function drawCalloutBox(titleText, items, fillCol, borderCol, titleCol) {
      if (!items || items.length === 0) return;
      const wrappedEntries = items.map((it) => wrapText(`• ${it}`, USABLE_W - 24, 7.9, false, 3));
      const totalLines = wrappedEntries.reduce((acc, arr) => acc + arr.length, 0);
      const boxH = 22 + totalLines * 10.5 + 6;

      if (curY + boxH > PAGE_H - 42) {
        pages.push(c);
        ({ c, y: curY } = startNewSummaryPage(false));
      }

      c.fillStrokeRect(MARGIN, curY, USABLE_W, boxH, fillCol, borderCol, 0.7);
      c.fillRect(MARGIN, curY, 3.5, boxH, borderCol);
      c.text(titleText, MARGIN + 11, curY + 14, 8.4, titleCol, true);

      let lineY = curY + 26;
      for (const entryLines of wrappedEntries) {
        for (const ln of entryLines) {
          c.text(ln, MARGIN + 11, lineY, 7.9, [0.15, 0.20, 0.28], false);
          lineY += 10.5;
        }
      }
      curY += boxH + 8;
    }

    drawCalloutBox(
      "Cruces de horario detectados",
      analysis.activeConflicts,
      [0.996, 0.920, 0.920],
      [0.863, 0.149, 0.149],
      [0.725, 0.110, 0.110]
    );
    drawCalloutBox(
      "Alertas de traslado entre modalidades o clases sin horario",
      analysis.transitionWarnings,
      [1.000, 0.975, 0.890],
      [0.851, 0.467, 0.024],
      [0.706, 0.325, 0.035]
    );

    const extraNotes = [...(analysis.infoNotes || [])];
    if (plan.blockedSlots && plan.blockedSlots.length > 0) {
      const grouped = plan.blockedSlots
        .slice()
        .sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.start - b.start)
        .map(formatSession)
        .join(", ");
      extraNotes.push(`Horas personales bloqueadas en este plan: ${grouped}.`);
    }
    drawCalloutBox(
      "Notas de franja madrugada y disponibilidad personal",
      extraNotes,
      [0.945, 0.965, 1.000],
      [0.376, 0.569, 0.949],
      [0.114, 0.306, 0.847]
    );

    pages.push(c);

    // Agregar pie de página a todas las páginas de resumen
    const totalPages = 1 + pages.length;
    const footerTxt = `Organizador de Horarios • ${dataset.periodo || "Actual"} • Plan ${planKey}`;
    for (let i = 0; i < pages.length; i++) {
      drawFooter(pages[i], footerTxt, i + 2, totalPages);
    }

    return pages.map((p) => p.toStreamString());
  }

  function assemblePdf(pageStreams) {
    const objects = [];
    // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold
    objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    const pageObjIds = [];
    for (let i = 0; i < pageStreams.length; i++) {
      pageObjIds.push(5 + i * 2);
    }
    const kidsStr = pageObjIds.map((id) => `${id} 0 R`).join(" ");
    objects.push(`2 0 obj\n<< /Type /Pages /Count ${pageStreams.length} /Kids [ ${kidsStr} ] >>\nendobj\n`);
    objects.push("3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");
    objects.push("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");

    for (let i = 0; i < pageStreams.length; i++) {
      const pageId = 5 + i * 2;
      const contentId = pageId + 1;
      const streamData = pageStreams[i];
      objects.push(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [ 0 0 ${fmt(PAGE_W)} ${fmt(PAGE_H)} ] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );
      objects.push(
        `${contentId} 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}endstream\nendobj\n`
      );
    }

    let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
    // Mantener cabecera binaria en bytes exactos (cada char < 256)
    const offsets = [0];
    for (let i = 0; i < objects.length; i++) {
      offsets.push(pdf.length);
      pdf += objects[i];
    }

    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += "0000000000 65535 f \n";
    for (let i = 1; i < offsets.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
    }

    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }

  function buildSchedulePdfBytes(opts) {
    const now = new Date();
    const generatedAtStr = now.toLocaleString("es-CO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
    const fullOpts = { ...opts, generatedAtStr };
    const summaryStreams = renderSummaryPages(fullOpts);
    const totalPages = 1 + summaryStreams.length;
    const page1Stream = renderPage1Calendar(fullOpts, totalPages);
    return {
      bytes: assemblePdf([page1Stream, ...summaryStreams]),
      pageCount: totalPages
    };
  }

  function downloadSchedulePdf(opts) {
    const { bytes, pageCount } = buildSchedulePdfBytes(opts);
    const periodoSlug = sanitizeForWinAnsi(opts.dataset?.periodo || "actual")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const fileName = `horario-${periodoSlug || "actual"}-plan-${opts.planKey || "A"}.pdf`;

    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    return { fileName, byteLength: bytes.length, pageCount };
  }

  window.SchedulePdfExporter = {
    buildSchedulePdfBytes,
    downloadSchedulePdf
  };
})();
