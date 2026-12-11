/**
 * Motor Dual de Extracción y Validación de Horarios PDF por Coordenadas (X, Y)
 * - Motor A: PDF.js (cuando está disponible vía CDN)
 * - Motor B: Parser nativo offline (DecompressionStream FlateDecode + WinAnsi / ToUnicode CMap)
 * Reconstruye la tabla por intervalos de coordenadas X de las columnas del encabezado,
 * evitando errores de desplazamiento cuando hay celdas vacías sin punto '.' (ej. Clase 2092).
 */
(function () {
  "use strict";

  const DAYS_ORDER = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"];

  // Tabla Windows-1252 para bytes 0x80..0x9F en WinAnsiEncoding
  const WIN1252_EXT = {
    0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026,
    0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160,
    0x8b: 0x2039, 0x8c: 0x0152, 0x8e: 0x017d, 0x91: 0x2018, 0x92: 0x2019,
    0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014,
    0x98: 0x02dc, 0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a, 0x9c: 0x0153,
    0x9e: 0x017e, 0x9f: 0x0178
  };

  function normalizeText(str) {
    if (!str) return "";
    return String(str)
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
  }

  function decodeWinAnsiBytes(byteArr, cmap) {
    if (cmap && cmap.size > 0) {
      // Try 2-byte or 1-byte CMap lookup
      if (cmap.isTwoByte && byteArr.length % 2 === 0) {
        let out = "";
        for (let i = 0; i < byteArr.length; i += 2) {
          const code = (byteArr[i] << 8) | byteArr[i + 1];
          out += cmap.map.has(code) ? cmap.map.get(code) : String.fromCharCode(code);
        }
        return out;
      }
      let out = "";
      for (let i = 0; i < byteArr.length; i++) {
        const b = byteArr[i];
        if (cmap.map.has(b)) {
          out += cmap.map.get(b);
        } else {
          const cp = WIN1252_EXT[b] || b;
          out += String.fromCharCode(cp);
        }
      }
      return out;
    }
    let out = "";
    for (let i = 0; i < byteArr.length; i++) {
      const b = byteArr[i];
      const cp = WIN1252_EXT[b] || b;
      out += String.fromCharCode(cp);
    }
    return out;
  }

  async function decompressFlate(uint8) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("Este navegador no soporta DecompressionStream nativo.");
    }
    // Intentar primero zlib ('deflate'), luego raw deflate saltando cabecera de 2 bytes
    const modes = [
      { format: "deflate", data: uint8 },
      { format: "deflate-raw", data: uint8.subarray(2) }
    ];
    let lastErr = null;
    for (const m of modes) {
      try {
        const ds = new DecompressionStream(m.format);
        const writer = ds.writable.getWriter();
        writer.write(m.data);
        writer.close();
        const resp = new Response(ds.readable);
        const ab = await resp.arrayBuffer();
        return new Uint8Array(ab);
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error("No se pudo descomprimir stream FlateDecode.");
  }

  function bytesToLatin1(u8) {
    let s = "";
    const chunk = 0x8000;
    for (let i = 0; i < u8.length; i += chunk) {
      s += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
    }
    return s;
  }

  function parseToUnicodeCMap(cmapText) {
    const map = new Map();
    let isTwoByte = false;

    const bfCharRegex = /beginbfchar([\s\S]*?)endbfchar/g;
    let m;
    while ((m = bfCharRegex.exec(cmapText)) !== null) {
      const pairRegex = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g;
      let pm;
      while ((pm = pairRegex.exec(m[1])) !== null) {
        if (pm[1].length > 2) isTwoByte = true;
        const src = parseInt(pm[1], 16);
        let dst = "";
        for (let i = 0; i < pm[2].length; i += 4) {
          dst += String.fromCharCode(parseInt(pm[2].slice(i, i + 4), 16));
        }
        map.set(src, dst);
      }
    }

    const bfRangeRegex = /beginbfrange([\s\S]*?)endbfrange/g;
    while ((m = bfRangeRegex.exec(cmapText)) !== null) {
      const lineRegex = /<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(?:<([0-9A-Fa-f]+)>|\[([^\]]*)\])/g;
      let rm;
      while ((rm = lineRegex.exec(m[1])) !== null) {
        if (rm[1].length > 2) isTwoByte = true;
        const start = parseInt(rm[1], 16);
        const end = parseInt(rm[2], 16);
        if (rm[3]) {
          let target = parseInt(rm[3], 16);
          for (let code = start; code <= end; code++) {
            map.set(code, String.fromCharCode(target++));
          }
        } else if (rm[4]) {
          const arrHex = rm[4].match(/<([0-9A-Fa-f]+)>/g) || [];
          for (let idx = 0; idx < arrHex.length && start + idx <= end; idx++) {
            const hex = arrHex[idx].slice(1, -1);
            let dst = "";
            for (let i = 0; i < hex.length; i += 4) {
              dst += String.fromCharCode(parseInt(hex.slice(i, i + 4), 16));
            }
            map.set(start + idx, dst);
          }
        }
      }
    }
    return { size: map.size, isTwoByte, map };
  }

  function decodePdfLiteralToBytes(lit) {
    const out = [];
    let i = 0;
    while (i < lit.length) {
      const c = lit[i];
      if (c === "\\" && i + 1 < lit.length) {
        const n = lit[i + 1];
        if (n >= "0" && n <= "7") {
          let oct = n;
          i += 2;
          if (i < lit.length && lit[i] >= "0" && lit[i] <= "7") oct += lit[i++];
          if (i < lit.length && lit[i] >= "0" && lit[i] <= "7") oct += lit[i++];
          out.push(parseInt(oct, 8) & 0xff);
          continue;
        }
        if (n === "\r") {
          i += 2;
          if (i < lit.length && lit[i] === "\n") i++;
          continue;
        }
        if (n === "\n") {
          i += 2;
          continue;
        }
        switch (n) {
          case "n": out.push(10); break;
          case "r": out.push(13); break;
          case "t": out.push(9); break;
          case "b": out.push(8); break;
          case "f": out.push(12); break;
          case "(": out.push(40); break;
          case ")": out.push(41); break;
          case "\\": out.push(92); break;
          default: out.push(n.charCodeAt(0) & 0xff); break;
        }
        i += 2;
      } else {
        out.push(c.charCodeAt(0) & 0xff);
        i++;
      }
    }
    return out;
  }

  function multiplyMatrix(m1, m2) {
    return [
      m1[0] * m2[0] + m1[1] * m2[2],
      m1[0] * m2[1] + m1[1] * m2[3],
      m1[2] * m2[0] + m1[3] * m2[2],
      m1[2] * m2[1] + m1[3] * m2[3],
      m1[4] * m2[0] + m1[5] * m2[2] + m2[4],
      m1[4] * m2[1] + m1[5] * m2[3] + m2[5]
    ];
  }

  function parseContentStreamText(contentStr, pageNum, fontCMaps) {
    const items = [];
    // Tokenizador ligero de flujo gráfico/texto PDF (soporta q/Q/cm y BT..ET)
    const btRegex = /\bBT\b([\s\S]*?)\bET\b/g;
    let m;
    while ((m = btRegex.exec(contentStr)) !== null) {
      const block = m[1];
      let tm = [1, 0, 0, 1, 0, 0];
      let tlm = [1, 0, 0, 1, 0, 0];
      let leading = 0;
      let currentFont = null;

      // Recorrer tokens dentro de BT..ET en orden exacto (respeta paréntesis con corchetes internos)
      const tokenRegex = /\/([A-Za-z0-9_+-]+)|\[((?:\((?:\\[\s\S]|[^\\)])*\)|[^\]])*)\]|\((?:\\[\s\S]|[^\\)])*\)|<([0-9A-Fa-f\s]+)>|([+-]?(?:\d+\.?\d*|\.\d+))|([A-Za-z*'"]+)/g;
      const args = [];
      let tk;
      while ((tk = tokenRegex.exec(block)) !== null) {
        if (tk[1] !== undefined) {
          args.push({ type: "name", val: tk[1] });
        } else if (tk[2] !== undefined) {
          args.push({ type: "array", val: tk[2] });
        } else if (tk[0][0] === "(") {
          args.push({ type: "lit", val: tk[0].slice(1, -1) });
        } else if (tk[3] !== undefined) {
          args.push({ type: "hex", val: tk[3] });
        } else if (tk[4] !== undefined) {
          args.push({ type: "num", val: parseFloat(tk[4]) });
        } else if (tk[5] !== undefined) {
          const op = tk[5];
          const cmap = currentFont && fontCMaps ? fontCMaps.get(currentFont) : null;

          if (op === "Tf" && args.length >= 2) {
            const nameArg = args[args.length - 2];
            if (nameArg.type === "name") currentFont = nameArg.val;
          } else if (op === "Tm" && args.length >= 6) {
            const nums = args.slice(-6).map((a) => a.val || 0);
            tlm = nums.slice();
            tm = nums.slice();
          } else if ((op === "Td" || op === "TD") && args.length >= 2) {
            const tx = args[args.length - 2].val || 0;
            const ty = args[args.length - 1].val || 0;
            if (op === "TD") leading = -ty;
            tlm = multiplyMatrix([1, 0, 0, 1, tx, ty], tlm);
            tm = tlm.slice();
          } else if (op === "TL" && args.length >= 1) {
            leading = args[args.length - 1].val || 0;
          } else if (op === "T*") {
            tlm = multiplyMatrix([1, 0, 0, 1, 0, -leading], tlm);
            tm = tlm.slice();
          } else if ((op === "Tj" || op === "'" || op === '"') && args.length >= 1) {
            if (op === "'" || op === '"') {
              tlm = multiplyMatrix([1, 0, 0, 1, 0, -leading], tlm);
              tm = tlm.slice();
            }
            const strArg = args[args.length - 1];
            let text = "";
            if (strArg.type === "lit") {
              text = decodeWinAnsiBytes(decodePdfLiteralToBytes(strArg.val), cmap);
            } else if (strArg.type === "hex") {
              const clean = strArg.val.replace(/\s+/g, "");
              const bArr = [];
              for (let h = 0; h + 1 < clean.length; h += 2) {
                bArr.push(parseInt(clean.slice(h, h + 2), 16));
              }
              text = decodeWinAnsiBytes(bArr, cmap);
            }
            if (text && text.trim().length > 0) {
              items.push({ page: pageNum, x: tm[4], y: tm[5], width: 0, text });
            }
          } else if (op === "TJ" && args.length >= 1) {
            const arrArg = args[args.length - 1];
            if (arrArg.type === "array") {
              const inner = arrArg.val;
              let text = "";
              let idx = 0;
              while (idx < inner.length) {
                if (inner[idx] === "(") {
                  let depth = 1;
                  const start = idx + 1;
                  idx++;
                  while (idx < inner.length && depth > 0) {
                    if (inner[idx] === "\\") { idx += 2; continue; }
                    if (inner[idx] === "(") depth++;
                    else if (inner[idx] === ")") depth--;
                    idx++;
                  }
                  const lit = inner.slice(start, idx - 1);
                  text += decodeWinAnsiBytes(decodePdfLiteralToBytes(lit), cmap);
                } else if (inner[idx] === "<") {
                  const endH = inner.indexOf(">", idx + 1);
                  if (endH > idx) {
                    const clean = inner.slice(idx + 1, endH).replace(/\s+/g, "");
                    const bArr = [];
                    for (let h = 0; h + 1 < clean.length; h += 2) {
                      bArr.push(parseInt(clean.slice(h, h + 2), 16));
                    }
                    text += decodeWinAnsiBytes(bArr, cmap);
                    idx = endH + 1;
                  } else idx++;
                } else if (inner[idx] === "-" || (inner[idx] >= "0" && inner[idx] <= "9")) {
                  // Kerning number: large negative adjustment (<= -180) in PDF TJ represents a word space
                  const numMatch = inner.slice(idx).match(/^[+-]?(?:\d+\.?\d*|\.\d+)/);
                  if (numMatch) {
                    const kern = parseFloat(numMatch[0]);
                    if (kern <= -180 && text.length > 0 && !text.endsWith(" ")) {
                      text += " ";
                    }
                    idx += numMatch[0].length;
                  } else idx++;
                } else {
                  idx++;
                }
              }
              if (text && text.trim().length > 0) {
                items.push({ page: pageNum, x: tm[4], y: tm[5], width: 0, text });
              }
            }
          }
          args.length = 0;
        }
      }
    }
    return items;
  }

  async function extractItemsWithNativeParser(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const pdfStr = bytesToLatin1(bytes);

    // 1. Indexar todos los objetos indirectos N 0 obj ... endobj
    const objects = new Map();
    const objHeaderRegex = /(?:^|\r|\n)(\d+)\s+(\d+)\s+obj\b/g;
    const headers = [];
    let hm;
    while ((hm = objHeaderRegex.exec(pdfStr)) !== null) {
      const leadLen = hm[0].length - hm[0].replace(/^[\r\n]+/, "").length;
      headers.push({
        id: parseInt(hm[1], 10),
        headerStart: hm.index + leadLen,
        bodyStart: hm.index + hm[0].length
      });
    }

    for (let i = 0; i < headers.length; i++) {
      const h = headers[i];
      const limit = i + 1 < headers.length ? headers[i + 1].headerStart : pdfStr.length;
      const endObjIdx = pdfStr.indexOf("endobj", h.bodyStart);
      const actualEnd = endObjIdx > 0 && endObjIdx < limit ? endObjIdx : limit;
      const rawBody = pdfStr.slice(h.bodyStart, actualEnd);

      // Revisar si tiene stream
      const streamPosRel = rawBody.indexOf("stream");
      let dictStr = rawBody;
      let streamBytes = null;

      if (streamPosRel >= 0 && (rawBody[streamPosRel - 1] === ">" || /\s/.test(rawBody[streamPosRel - 1] || " "))) {
        const afterStream = h.bodyStart + streamPosRel + 6;
        if (bytes[afterStream] === 13 || bytes[afterStream] === 10) {
          let sStart = afterStream;
          if (bytes[sStart] === 13) sStart++;
          if (bytes[sStart] === 10) sStart++;
          const endStreamIdx = pdfStr.indexOf("endstream", sStart);
          if (endStreamIdx > sStart && endStreamIdx <= actualEnd) {
            let sEnd = endStreamIdx;
            if (bytes[sEnd - 1] === 10) {
              sEnd--;
              if (bytes[sEnd - 1] === 13) sEnd--;
            } else if (bytes[sEnd - 1] === 13) {
              sEnd--;
            }
            dictStr = rawBody.slice(0, streamPosRel);
            streamBytes = bytes.subarray(sStart, sEnd);
          }
        }
      }
      objects.set(h.id, { id: h.id, dict: dictStr.trim(), streamBytes });
    }

    async function getStreamDecodedBytes(obj) {
      if (!obj || !obj.streamBytes) return null;
      if (/\/FlateDecode\b/.test(obj.dict)) {
        return await decompressFlate(obj.streamBytes);
      }
      return obj.streamBytes;
    }

    // 2. Expandir /Type /ObjStm (Object Streams comprimidos en PDF 1.5+)
    for (const obj of Array.from(objects.values())) {
      if (/\/Type\s*\/ObjStm\b/.test(obj.dict) && obj.streamBytes) {
        try {
          const firstM = obj.dict.match(/\/First\s+(\d+)/);
          const nM = obj.dict.match(/\/N\s+(\d+)/);
          if (!firstM || !nM) continue;
          const firstOffset = parseInt(firstM[1], 10);
          const count = parseInt(nM[1], 10);
          const dec = await getStreamDecodedBytes(obj);
          const decStr = bytesToLatin1(dec);
          const headerPart = decStr.slice(0, firstOffset).trim().split(/\s+/).map(Number);
          const pairs = [];
          for (let k = 0; k + 1 < headerPart.length && pairs.length < count; k += 2) {
            pairs.push({ id: headerPart[k], offset: firstOffset + headerPart[k + 1] });
          }
          for (let k = 0; k < pairs.length; k++) {
            const endOff = k + 1 < pairs.length ? pairs[k + 1].offset : decStr.length;
            const subDict = decStr.slice(pairs[k].offset, endOff).trim();
            if (!objects.has(pairs[k].id)) {
              objects.set(pairs[k].id, { id: pairs[k].id, dict: subDict, streamBytes: null });
            }
          }
        } catch (_e) {
          // Continuar si algún ObjStm auxiliar falla
        }
      }
    }

    // 3. Resolver árbol de páginas /Type /Pages -> /Kids en orden exacto
    const pageObjs = [];
    const visited = new Set();

    function collectPages(objId) {
      if (visited.has(objId)) return;
      visited.add(objId);
      const o = objects.get(objId);
      if (!o) return;
      if (/\/Type\s*\/Pages\b/.test(o.dict)) {
        const kidsMatch = o.dict.match(/\/Kids\s*\[([^\]]+)\]/);
        if (kidsMatch) {
          const refs = kidsMatch[1].match(/(\d+)\s+\d+\s+R/g) || [];
          for (const r of refs) {
            collectPages(parseInt(r, 10));
          }
        }
      } else if (/\/Type\s*\/Page\b/.test(o.dict)) {
        pageObjs.push(o);
      }
    }

    // Buscar Catalog -> Pages
    for (const o of objects.values()) {
      if (/\/Type\s*\/Catalog\b/.test(o.dict)) {
        const pm = o.dict.match(/\/Pages\s+(\d+)\s+\d+\s+R/);
        if (pm) collectPages(parseInt(pm[1], 10));
      }
    }
    if (pageObjs.length === 0) {
      for (const o of objects.values()) {
        if (/\/Type\s*\/Page\b/.test(o.dict)) pageObjs.push(o);
      }
    }

    // 4. Extraer texto y coordenadas página por página
    const allItems = [];
    let pageNum = 0;
    for (const pObj of pageObjs) {
      pageNum++;
      // Resolver CMaps /ToUnicode de fuentes de la página
      const fontCMaps = new Map();
      let resStr = pObj.dict;
      const resRef = pObj.dict.match(/\/Resources\s+(\d+)\s+\d+\s+R/);
      if (resRef && objects.has(parseInt(resRef[1], 10))) {
        resStr = objects.get(parseInt(resRef[1], 10)).dict;
      }
      const fontBlockM = resStr.match(/\/Font\s*<<([\s\S]*?)>>/);
      if (fontBlockM) {
        const fRefs = fontBlockM[1].matchAll(/\/([A-Za-z0-9_+-]+)\s+(\d+)\s+\d+\s+R/g);
        for (const fr of fRefs) {
          const fName = fr[1];
          const fObj = objects.get(parseInt(fr[2], 10));
          if (fObj) {
            const tuM = fObj.dict.match(/\/ToUnicode\s+(\d+)\s+\d+\s+R/);
            if (tuM) {
              const tuObj = objects.get(parseInt(tuM[1], 10));
              const tuBytes = await getStreamDecodedBytes(tuObj);
              if (tuBytes) {
                const cmap = parseToUnicodeCMap(bytesToLatin1(tuBytes));
                if (cmap.size > 0) fontCMaps.set(fName, cmap);
              }
            }
          }
        }
      }

      // Resolver /Contents (único o arreglo)
      const contentIds = [];
      const arrCont = pObj.dict.match(/\/Contents\s*\[([^\]]+)\]/);
      if (arrCont) {
        const refs = arrCont[1].match(/(\d+)\s+\d+\s+R/g) || [];
        for (const r of refs) contentIds.push(parseInt(r, 10));
      } else {
        const singleCont = pObj.dict.match(/\/Contents\s+(\d+)\s+\d+\s+R/);
        if (singleCont) contentIds.push(parseInt(singleCont[1], 10));
      }

      let combinedStream = "";
      for (const cid of contentIds) {
        const cObj = objects.get(cid);
        const decBytes = await getStreamDecodedBytes(cObj);
        if (decBytes) combinedStream += "\n" + bytesToLatin1(decBytes);
      }

      const pageItems = parseContentStreamText(combinedStream, pageNum, fontCMaps);
      for (const it of pageItems) allItems.push(it);
    }

    return { pageCount: pageObjs.length, items: allItems, engine: "native-offline" };
  }

  async function extractItemsWithPdfJs(arrayBuffer) {
    if (!window.pdfjsLib) {
      throw new Error("PDF.js no disponible");
    }
    const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer.slice(0) });
    const doc = await loadingTask.promise;
    const allItems = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      for (const item of tc.items) {
        if (item.str && item.str.trim().length > 0) {
          allItems.push({
            page: p,
            x: item.transform[4],
            y: item.transform[5],
            width: item.width || 0,
            text: item.str
          });
        }
      }
    }
    return { pageCount: doc.numPages, items: allItems, engine: "pdfjs" };
  }

  function detectHeaderBorders(rowItems) {
    const map = {};
    const sorted = rowItems.slice().sort((a, b) => a.x - b.x);

    for (const it of sorted) {
      const t = normalizeText(it.text);
      if (!t) continue;
      if (t.includes("semestre") && map.Semestre === undefined) map.Semestre = it.x;
      if ((t.includes("asignatura") || t.includes("nombre")) && (map.Asignatura === undefined || it.x < map.Asignatura)) {
        map.Asignatura = it.x;
      }
      if ((t.includes("clase") || t === "no" || t === "nº" || t === "n°") && (map.Clase === undefined || it.x < map.Clase)) {
        // Evitar capturar 'nombre' como 'no'
        if (!t.includes("nombre")) map.Clase = it.x;
      }
      if (t === "lun" || t === "lunes") map.Lun = it.x;
      if (t === "mar" || t === "martes") map.Mar = it.x;
      if (t === "mie" || t === "miercoles") map.Mie = it.x;
      if (t === "jue" || t === "jueves") map.Jue = it.x;
      if (t === "vie" || t === "viernes") map.Vie = it.x;
      if (t === "sab" || t === "sabado") map.Sab = it.x;
      if (t === "dom" || t === "domingo") map.Dom = it.x;
      if (t.includes("equiv")) map.Equiv = it.x;
      if (t.includes("modalidad")) map.Modalidad = it.x;
    }

    const matchedDays = DAYS_ORDER.filter((d) => map[d] !== undefined).length;
    if (matchedDays < 5 || map.Asignatura === undefined || map.Clase === undefined || map.Modalidad === undefined) {
      return null;
    }

    const dayWidth = (map.Dom - map.Lun) / 6.0;
    const hasEquiv = map.Equiv !== undefined;

    // Construir columnas dinámicas con márgenes calibrados para el formato Excel institucional
    const columns = [
      { name: "Semestre", minX: 0 },
      { name: "Asignatura", minX: map.Asignatura - 4.0 },
      { name: "Clase", minX: map.Clase - 9.0 },
      { name: "Lun", minX: map.Lun - 3.5 },
      { name: "Mar", minX: map.Mar - 3.5 },
      { name: "Mie", minX: map.Mie - 3.5 },
      { name: "Jue", minX: map.Jue - 3.5 },
      { name: "Vie", minX: map.Vie - 3.5 },
      { name: "Sab", minX: map.Sab - 3.5 },
      { name: "Dom", minX: map.Dom - 3.5 }
    ];

    if (hasEquiv) {
      columns.push({ name: "Equiv", minX: map.Equiv - 3.5 });
      columns.push({
        name: "Modalidad",
        minX: Math.min(map.Modalidad - 8.5, map.Equiv + dayWidth * 0.85)
      });
    } else {
      columns.push({
        name: "Modalidad",
        minX: Math.min(map.Modalidad - 8.5, map.Dom + dayWidth * 0.9)
      });
    }

    for (let i = 0; i < columns.length; i++) {
      columns[i].maxX = i + 1 < columns.length ? columns[i + 1].minX : 99999;
    }
    return columns;
  }

  function joinCellItems(cellItems) {
    if (!cellItems || cellItems.length === 0) return "";
    if (cellItems.length === 1) return cellItems[0].text.trim();
    const sorted = cellItems.slice().sort((a, b) => a.x - b.x);
    let out = sorted[0].text;
    for (let i = 1; i < sorted.length; i++) {
      const prev = sorted[i - 1];
      const curr = sorted[i];
      if (prev.width > 0) {
        const gap = curr.x - (prev.x + prev.width);
        if (gap > 1.8 && !out.endsWith(" ") && !curr.text.startsWith(" ")) {
          out += " ";
        }
        out += curr.text;
      } else {
        out = out.trim() + " " + curr.text.trim();
      }
    }
    return out.replace(/\s+/g, " ").trim();
  }

  function parseDayTimeRanges(val) {
    // Soporta formatos "14..17", "07..10", y también variantes futuras "14-17", "14:00-17:00", "14:00..17:00"
    const ranges = [];
    const regex = /(\d{1,2})(?::\d{2})?\s*(?:\.\.+|[-–—])\s*(\d{1,2})(?::\d{2})?/g;
    let m;
    while ((m = regex.exec(val)) !== null) {
      const start = parseInt(m[1], 10);
      const end = parseInt(m[2], 10);
      if (!isNaN(start) && !isNaN(end) && start >= 0 && end <= 24 && start < end) {
        const padS = String(start).padStart(2, "0");
        const padE = String(end).padStart(2, "0");
        ranges.push({ start, end, raw: `${padS}..${padE}` });
      }
    }
    return ranges;
  }

  function buildDatasetFromPositionedItems(items, meta) {
    const byPage = new Map();
    for (const it of items) {
      if (!byPage.has(it.page)) byPage.set(it.page, []);
      byPage.get(it.page).push(it);
    }

    const pageNumbers = Array.from(byPage.keys()).sort((a, b) => a - b);
    const parsedRows = [];
    let lastColumns = null;
    let pagesWithHeader = 0;
    let detectedColumnNames = [];

    for (const pg of pageNumbers) {
      const pgItems = byPage.get(pg).slice().sort((a, b) => b.y - a.y || a.x - b.x);
      const clusters = [];

      for (const it of pgItems) {
        let target = null;
        for (const cl of clusters) {
          if (Math.abs(cl.y - it.y) <= 3.0) {
            target = cl;
            break;
          }
        }
        if (!target) {
          clusters.push({ y: it.y, items: [it] });
        } else {
          target.items.push(it);
          target.y = target.items.reduce((acc, x) => acc + x.y, 0) / target.items.length;
        }
      }

      clusters.sort((a, b) => b.y - a.y);

      let activeCols = lastColumns;
      for (const cl of clusters) {
        const maybeCols = detectHeaderBorders(cl.items);
        if (maybeCols) {
          activeCols = maybeCols;
          lastColumns = maybeCols;
          pagesWithHeader++;
          detectedColumnNames = maybeCols.map((c) => c.name);
          continue; // Es fila de encabezado
        }
        if (!activeCols) continue;

        const buckets = {};
        for (const c of activeCols) buckets[c.name] = [];

        for (const it of cl.items) {
          for (const c of activeCols) {
            if (it.x >= c.minX && it.x < c.maxX) {
              buckets[c.name].push(it);
              break;
            }
          }
        }

        const row = {
          Page: pg,
          Semestre: joinCellItems(buckets.Semestre),
          Asignatura: joinCellItems(buckets.Asignatura),
          Clase: joinCellItems(buckets.Clase),
          Lun: joinCellItems(buckets.Lun),
          Mar: joinCellItems(buckets.Mar),
          Mie: joinCellItems(buckets.Mie),
          Jue: joinCellItems(buckets.Jue),
          Vie: joinCellItems(buckets.Vie),
          Sab: joinCellItems(buckets.Sab),
          Dom: joinCellItems(buckets.Dom),
          Equiv: buckets.Equiv ? joinCellItems(buckets.Equiv) : "",
          Modalidad: joinCellItems(buckets.Modalidad)
        };

        // Filtrar posibles pies de página o líneas vacías
        if (!row.Clase && !row.Asignatura) continue;
        if (!/^\d+$/.test(row.Clase)) continue;

        parsedRows.push(row);
      }
    }

    if (!lastColumns || pagesWithHeader === 0) {
      throw new Error(
        "Formato incompatible: este PDF no contiene las columnas oficiales de oferta de materias (Semestre, Nombre Asignatura, Nº Clase, días Lun–Dom y Modalidad)."
      );
    }

    if (parsedRows.length === 0) {
      throw new Error(
        "Se encontró el encabezado de columnas, pero no se detectaron materias con Nº Clase numérico válido en el documento."
      );
    }

    // Detectar asignaturas repetidas entre categorías distintas (ej. Futbol)
    const subjCats = new Map();
    for (const r of parsedRows) {
      const sn = normalizeText(r.Asignatura);
      if (!subjCats.has(sn)) subjCats.set(sn, []);
      const list = subjCats.get(sn);
      if (!list.includes(r.Semestre)) list.push(r.Semestre);
    }

    const classes = [];
    const anomalies = [];
    const seenClaseIds = new Map();

    for (const r of parsedRows) {
      const sessions = [];
      const warnings = [];
      const rawDays = {};
      let totalHours = 0;
      let hadBlankNoDot = false;

      for (let di = 0; di < DAYS_ORDER.length; di++) {
        const d = DAYS_ORDER[di];
        const val = r[d] || "";
        rawDays[d] = val;
        if (val === "") {
          hadBlankNoDot = true;
        } else if (val !== ".") {
          const ranges = parseDayTimeRanges(val);
          if (ranges.length === 0) {
            warnings.push(`Formato de hora inusual en ${d}: "${val}"`);
          }
          for (const rg of ranges) {
            totalHours += rg.end - rg.start;
            const isEarly = rg.start < 6;
            if (isEarly) {
              warnings.push(
                `Incluye franja de madrugada (${d} ${rg.raw.replace("..", ":00–")}:00, modalidad ${r.Modalidad}). El sistema académico igualmente valida cruces en esta franja.`
              );
            }
            sessions.push({
              day: d,
              dayIndex: di,
              start: rg.start,
              end: rg.end,
              raw: rg.raw,
              isEarlyMorning: isEarly
            });
          }
        }
      }

      if (sessions.length === 0) {
        warnings.push("Sin horario asignado en el PDF oficial (todas las celdas de día aparecen con '.').");
        anomalies.push({
          type: "no_schedule",
          clase: r.Clase,
          asignatura: r.Asignatura,
          semestre: r.Semestre,
          page: r.Page,
          message: `Clase ${r.Clase} (${r.Asignatura}, Semestre ${r.Semestre}, Pág. ${r.Page}): no tiene horas asignadas en el PDF.`
        });
      }

      if (hadBlankNoDot) {
        anomalies.push({
          type: "blank_cell_no_dot",
          clase: r.Clase,
          asignatura: r.Asignatura,
          semestre: r.Semestre,
          page: r.Page,
          message: `Clase ${r.Clase} (${r.Asignatura}, Pág. ${r.Page}): celda vacía sin punto '.' detectada y alineada exactamente por coordenada X.`
        });
      }

      let uniqueId = r.Clase;
      if (seenClaseIds.has(r.Clase)) {
        const count = seenClaseIds.get(r.Clase) + 1;
        seenClaseIds.set(r.Clase, count);
        uniqueId = `${r.Clase}-${count}`;
        warnings.push(`Nº Clase ${r.Clase} aparece duplicado en el PDF.`);
        anomalies.push({
          type: "duplicate_clase",
          clase: r.Clase,
          asignatura: r.Asignatura,
          semestre: r.Semestre,
          page: r.Page,
          message: `Nº Clase ${r.Clase} repetido en Pág. ${r.Page} (${r.Asignatura}).`
        });
      } else {
        seenClaseIds.set(r.Clase, 1);
      }

      const snNorm = normalizeText(r.Asignatura);
      const semNorm = normalizeText(r.Semestre);
      const catsForSubj = subjCats.get(snNorm) || [];
      if (catsForSubj.length > 1) {
        warnings.push(`Esta asignatura también se oferta en otra categoría: ${catsForSubj.join(" / ")}.`);
      }

      classes.push({
        id: uniqueId,
        clase: r.Clase,
        semestre: r.Semestre || "Sin especificar",
        asignatura: r.Asignatura,
        subjectKey: `${semNorm}::${snNorm}`,
        subjectNameNorm: snNorm,
        modalidad: r.Modalidad || "Presencial",
        equiv: r.Equiv && r.Equiv !== "." ? r.Equiv : "",
        page: r.Page,
        rawDays,
        sessions,
        totalHours,
        hasSchedule: sessions.length > 0,
        warnings
      });
    }

    for (const [sn, cats] of subjCats.entries()) {
      if (cats.length > 1) {
        const sample = parsedRows.find((x) => normalizeText(x.Asignatura) === sn);
        const name = sample ? sample.Asignatura : sn;
        anomalies.push({
          type: "cross_category_subject",
          clase: "",
          asignatura: name,
          semestre: cats.join(" / "),
          page: 0,
          message: `La asignatura '${name}' aparece en múltiples categorías (${cats.join(" y ")}). El planificador evita inscribirla por duplicado.`
        });
      }
    }

    const uniqueSubjectsByCategory = new Set(classes.map((c) => c.subjectKey)).size;
    const uniqueSubjectNames = new Set(classes.map((c) => c.subjectNameNorm)).size;

    const cleanName = (meta.fileName || "Horario.pdf").replace(/\.pdf$/i, "");
    const label = meta.periodo
      ? `${meta.periodo} • ${cleanName}`
      : `Materias Cargadas • ${meta.fileName || "Horario.pdf"}`;

    return {
      id: `custom-${Date.now()}`,
      label,
      periodo: meta.periodo || cleanName,
      programa: meta.programa || "Horario",
      sourceFile: meta.fileName || "Horario.pdf",
      pdfCreatedAt: new Date().toISOString().slice(0, 10),
      pageCount: meta.pageCount || pageNumbers.length,
      engineUsed: meta.engine || "coordinate-parser",
      isBuiltIn: false,
      formatValidation: {
        isValid: true,
        pagesWithHeader,
        totalPages: meta.pageCount || pageNumbers.length,
        detectedColumns: detectedColumnNames
      },
      audit: {
        totalClasses: classes.length,
        uniqueSubjectsByCategory,
        uniqueSubjectNames,
        anomalies
      },
      classes
    };
  }

  function hasValidPdfSignature(arrayBuffer) {
    if (!arrayBuffer || arrayBuffer.byteLength < 8) return false;
    const head = new Uint8Array(arrayBuffer, 0, Math.min(1024, arrayBuffer.byteLength));
    const str = bytesToLatin1(head);
    return str.includes("%PDF-");
  }

  async function parsePdfArrayBuffer(arrayBuffer, options = {}) {
    if (!hasValidPdfSignature(arrayBuffer)) {
      throw new Error("El archivo seleccionado no es un documento PDF válido.");
    }

    let extracted = null;
    let pdfJsError = null;

    // Intentar primero PDF.js si está cargado, con respaldo automático al motor nativo offline
    if (window.pdfjsLib) {
      try {
        extracted = await extractItemsWithPdfJs(arrayBuffer);
      } catch (err) {
        pdfJsError = err;
      }
    }

    if (!extracted || !extracted.items || extracted.items.length === 0) {
      try {
        extracted = await extractItemsWithNativeParser(arrayBuffer);
      } catch (nativeErr) {
        const detail = pdfJsError ? ` (PDF.js: ${pdfJsError.message}; Nativo: ${nativeErr.message})` : ` (${nativeErr.message})`;
        throw new Error("No fue posible leer el documento PDF" + detail);
      }
    }

    if (!extracted || !extracted.items || extracted.items.length === 0) {
      throw new Error(
        "Este PDF no contiene texto seleccionable (parece ser una imagen escaneada). Sube el PDF original generado por el sistema académico."
      );
    }

    return buildDatasetFromPositionedItems(extracted.items, {
      fileName: options.fileName || "Horario.pdf",
      periodo: options.periodo || "",
      programa: options.programa || "Horario",
      pageCount: extracted.pageCount,
      engine: extracted.engine
    });
  }

  async function parsePdfFile(file, options = {}) {
    const ab = await file.arrayBuffer();
    return await parsePdfArrayBuffer(ab, {
      ...options,
      fileName: file.name
    });
  }

  window.SchedulePdfParser = {
    DAYS_ORDER,
    normalizeText,
    parsePdfFile,
    parsePdfArrayBuffer,
    extractItemsWithNativeParser,
    extractItemsWithPdfJs,
    buildDatasetFromPositionedItems
  };
})();
