function app() {
    return {
        // ===== i18n =====
        lang: "de",
        dict: {
            de: {
                title: "ASN / QR Label Generator",
                subtitle: "Avery Presets • A4 Vorschau • Browser-Print",
                language: "Sprache",
                theme: "Theme",
                themeDark: "Dark",
                themeLight: "Light",
                themeMatrix: "Matrix",
                themeNavy: "Navy",
                themeCyber: "Cyberpunk",
                themePaper: "Papier",
                previewMode: "Vorschau",
                previewA4: "A4 komplett",
                auto: "Auto",
                autoOn: "an",
                autoOff: "aus",
                reset: "Reset",
                settings: "Einstellungen",
                preset: "Preset",
                start: "Startnummer",
                count: "Anzahl",
                prefix: "Prefix",
                digits: "Ziffern",
                sep: "Separator",
                sepNone: "(keinen)",
                prefixPos: "Prefix Position",
                numberPos: "Nummer Position",
                before: "vor Nummer",
                after: "nach Nummer",
                afterPrefix: "nach Prefix",
                beforePrefix: "vor Prefix",
                layout: "Layout",
                layoutCol: "Text über QR",
                layoutColRev: "QR über Text",
                layoutRow: "Text links, QR rechts",
                layoutRowRev: "QR links, Text rechts",
                layoutQrOnly: "Nur QR Code",
                qrContent: "QR Inhalt",
                qrSame: "wie Text",
                qrNumber: "nur Nummer",
                qrCustom: "Custom Template",
                qrTemplate: "Custom QR Template",
                tplHint: "Platzhalter: {{text}}, {{prefix}}, {{number}}",
                colorQr: "QR Farbe",
                colorText: "Text Farbe",
                fontFamily: "Schriftart",
                fontMm: "Font (mm)",
                innerPadMm: "Innenabstand (mm)",
                borderMm: "Border (mm)",
                offsetX: "Offset X (mm)",
                offsetY: "Offset Y (mm)",
                offsetHint:
                    "Feinjustage für Drucker. Erst mit 100% drucken, dann Offset in 0,1mm korrigieren.",
                render: "Render",
                print: "Print (Browser)…",
                calibration: "Kalibrierung",
                printHint:
                    "Druck: 100% / Actual size • kein “An Seite anpassen” • keine Header/Footer.",
                previewTitle: "Vorschau",
                previewHintA4: "Komplette A4 Seite (skaliert ins Fenster)",
                toastRendered: "Gerendert ✅",
                toastPrinting: "Öffne Druckdialog…",
                toastCal: "Kalibrierung erzeugt ✅",
                credit: "© 2026 Masterluke - Markus Müller",
            },
            en: {
                title: "ASN / QR Label Generator",
                subtitle: "Avery presets • A4 preview • Browser print",
                language: "Language",
                theme: "Theme",
                themeDark: "Dark",
                themeLight: "Light",
                themeMatrix: "Matrix",
                themeNavy: "Navy",
                themeCyber: "Cyberpunk",
                themePaper: "Paper",
                previewMode: "Preview",
                previewA4: "Full A4",
                auto: "Auto",
                autoOn: "on",
                autoOff: "off",
                reset: "Reset",
                settings: "Settings",
                preset: "Preset",
                start: "Start",
                count: "Count",
                prefix: "Prefix",
                digits: "Digits",
                sep: "Separator",
                sepNone: "(none)",
                prefixPos: "Prefix position",
                numberPos: "Number position",
                before: "before number",
                after: "after number",
                afterPrefix: "after prefix",
                beforePrefix: "before prefix",
                layout: "Layout",
                layoutCol: "Text above QR",
                layoutColRev: "QR above text",
                layoutRow: "Text left, QR right",
                layoutRowRev: "QR left, text right",
                layoutQrOnly: "QR Code Only",
                qrContent: "QR content",
                qrSame: "same as text",
                qrNumber: "number only",
                qrCustom: "Custom template",
                qrTemplate: "Custom QR template",
                tplHint: "Placeholders: {{text}}, {{prefix}}, {{number}}",
                colorQr: "QR Color",
                colorText: "Text Color",
                fontFamily: "Font Family",
                fontMm: "Font (mm)",
                innerPadMm: "Inner padding (mm)",
                borderMm: "Border (mm)",
                offsetX: "Offset X (mm)",
                offsetY: "Offset Y (mm)",
                offsetHint:
                    "Printer fine tuning. Print at 100% first, then adjust offsets in 0.1mm steps.",
                render: "Render",
                print: "Print (Browser)…",
                calibration: "Calibration",
                printHint:
                    "Print: 100% / Actual size • no “fit to page” • no header/footer.",
                previewTitle: "Preview",
                previewHintA4: "Full A4 page (scaled to window)",
                toastRendered: "Rendered ✅",
                toastPrinting: "Opening print dialog…",
                toastCal: "Calibration built ✅",
                credit: "© 2026 Masterluke - Markus Müller",
            },
        },
        t(k) {
            return this.dict[this.lang] && this.dict[this.lang][k]
                ? this.dict[this.lang][k]
                : k;
        },

        // ===== theme (NO auto color changes besides CSS variables) =====
        theme: "dark",
        applyTheme() {
            document.body.setAttribute("data-theme", this.theme);
            localStorage.setItem("theme", this.theme);
        },

        // ===== presets (corrected margins + gaps) =====
        presets: [
            {
                id: "L4731REV-25",
                name: "Avery L4731REV-25 — 25.4×10 mm — 189/sheet (7×27)",
                cols: 7,
                rows: 27,
                labelW: 25.4,
                labelH: 10.0,
                padX: 8.6,
                padY: 13.5,
                gapX: 2.5,
                gapY: 0.0,
            },
            {
                id: "L4730REV-25",
                name: "Avery L4730REV-25 — 17.8×10 mm — 270/sheet (10×27)",
                cols: 10,
                rows: 27,
                labelW: 17.8,
                labelH: 10.0,
                padX: 4.75,
                padY: 13.5,
                gapX: 2.5,
                gapY: 0.0,
            },
            {
                id: "L4732REV-25",
                name: "Avery L4732REV-25 — 35.6×16.9 mm — 80/sheet (5×16)",
                cols: 5,
                rows: 16,
                labelW: 35.6,
                labelH: 16.9,
                padX: 11.0,
                padY: 13.3,
                gapX: 2.5,
                gapY: 0.0,
            },
            {
                id: "L4736REV-25",
                name: "Avery L4736REV-25 — 45.7×21.2 mm — 48/sheet (4×12)",
                cols: 4,
                rows: 12,
                labelW: 45.7,
                labelH: 21.2,
                padX: 9.85,
                padY: 21.3,
                gapX: 2.5,
                gapY: 0.0,
            },
            {
                id: "L4737",
                name: "Avery L4737 — 63.5×29.6 mm — 27/sheet (3×9)",
                cols: 3,
                rows: 9,
                labelW: 63.5,
                labelH: 29.6,
                padX: 7.25,
                padY: 15.3,
                gapX: 2.5,
                gapY: 0.0,
            },
            {
                id: "L7651",
                name: "Avery L7651 — 38.1×21.2 mm — 65/sheet (5×13)",
                cols: 5,
                rows: 13,
                labelW: 38.1,
                labelH: 21.2,
                padX: 4.75,
                padY: 10.7,
                gapX: 2.5,
                gapY: 0.0,
            },
        ],
        presetId: "L4731REV-25",

        // ===== data =====
        startNum: 1,
        count: 189,
        prefix: "ASN",
        digits: 4,
        sep: "",
        prefixPos: "before",
        numberPos: "afterPrefix",
        layout: "row-rev",
        qrMode: "same",
        qrMode: "same",
        qrCustom: "{{text}}",
        qrColor: "#000000",
        textColor: "#000000",
        fontFamily: "sans-serif",
        fontMm: 3.0,
        innerPadMm: 0.6,
        borderMm: 0.2,
        offsetX: 0,
        offsetY: 0,

        // preview
        autoRefresh: true,

        // internal
        _renderTimer: null,
        _qrCache: new Map(), // key: value|px -> dataURL
        _lastRenderKey: "",

        init() {
            const savedTheme = localStorage.getItem("theme");
            if (["dark", "light", "matrix", "navy", "cyber", "paper"].includes(savedTheme))
                this.theme = savedTheme;
            const savedLang = localStorage.getItem("lang");
            if (savedLang === "de" || savedLang === "en") this.lang = savedLang;
            this.applyTheme();

            this.applyPreset();
            this.renderNow();
            window.addEventListener("resize", () => this.scalePreview());
        },

        onLang() {
            localStorage.setItem("lang", this.lang);
            // text only; no heavy rerender needed, but preview info updates:
            this.scalePreview();
        },

        getPreset() {
            return this.presets.find((p) => p.id === this.presetId) || this.presets[0];
        },

        presetHint() {
            const p = this.getPreset();
            return `${p.cols}×${p.rows} • Label ${p.labelW}×${p.labelH} mm • Gap ${p.gapX}/${p.gapY} mm • Margin L/T ${p.padX}/${p.padY} mm`;
        },

        previewInfo() {
            const p = this.getPreset();
            const total = p.cols * p.rows;
            return `A4 210×297 mm • ${p.id} • ${total} Labels • Offset ${this.offsetX}/${this.offsetY} mm`;
        },

        applyPreset() {
            const p = this.getPreset();
            if (p) {
                this.count = p.cols * p.rows;
            }
            // for now nothing else; keep user settings as is
            // (if you want preset-specific defaults, add here)
            this.scheduleRender(true);
        },

        changed(layoutAffects = true) {
            if (!this.autoRefresh) return;
            this.scheduleRender(layoutAffects);
        },

        scheduleRender(layoutAffects = true) {
            // Debounce hard to avoid “preview spin” while typing
            clearTimeout(this._renderTimer);
            this._renderTimer = setTimeout(() => {
                this.renderNow(layoutAffects);
            }, 120);
        },

        toast(msg, ms = 1100) {
            const t = document.getElementById("toast");
            t.textContent = msg;
            t.classList.add("show");
            t.style.display = "block";
            clearTimeout(this._toastTm);
            this._toastTm = setTimeout(() => {
                t.classList.remove("show");
                // small delay for transition then hide
                setTimeout(() => (t.style.display = "none"), 300);
            }, ms);
        },

        // ----- value builders -----
        padNumber(n) {
            const s = String(n);
            const d = Math.max(1, Number(this.digits) || 1);
            return s.length >= d ? s : "0".repeat(d - s.length) + s;
        },

        joinWithSep(a, b) {
            if (!a) return b;
            if (!b) return a;
            return this.sep ? `${a}${this.sep}${b}` : `${a}${b}`;
        },

        buildText(n) {
            const num = this.padNumber(n);
            const pre = this.prefix || "";
            let left = "",
                right = "";
            if (this.numberPos === "afterPrefix") {
                if (this.prefixPos === "before") {
                    left = pre;
                    right = num;
                } else {
                    left = num;
                    right = pre;
                }
            } else {
                if (this.prefixPos === "before") {
                    left = num;
                    right = pre;
                } else {
                    left = pre;
                    right = num;
                }
            }
            return this.joinWithSep(left, right);
        },

        buildQrValue(text, n) {
            const num = this.padNumber(n);
            if (this.qrMode === "same") return text;
            if (this.qrMode === "numberOnly") return num;
            return (this.qrCustom || "{{text}}")
                .replaceAll("{{text}}", text)
                .replaceAll("{{prefix}}", this.prefix || "")
                .replaceAll("{{number}}", num);
        },

        layoutClass() {
            switch (this.layout) {
                case "row":
                    return "layout-row";
                case "row-rev":
                    return "layout-row-rev";
                case "col-rev":
                    return "layout-col-rev";
                case "qr-only":
                    return "layout-qr-only";
                default:
                    return "layout-col";
            }
        },

        // ----- QR cache (fast preview changes) -----
        qrDataUrl(value, sizePx) {
            const key = `${value}||${sizePx}||${this.qrColor}`;
            const hit = this._qrCache.get(key);
            if (hit) return hit;

            // Global qrcode function expected from library
            const qr = qrcode(0, "M");
            qr.addData(value);
            qr.make();

            const count = qr.getModuleCount();
            const cell = Math.max(1, Math.floor(sizePx / count));
            const actual = cell * count;

            const canvas = document.createElement("canvas");
            canvas.width = actual;
            canvas.height = actual;
            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, actual, actual);
            ctx.fillStyle = this.qrColor || "#000";
            for (let r = 0; r < count; r++) {
                for (let c = 0; c < count; c++) {
                    if (qr.isDark(r, c)) ctx.fillRect(c * cell, r * cell, cell, cell);
                }
            }

            const url = canvas.toDataURL("image/png");
            this._qrCache.set(key, url);
            // keep cache bounded
            if (this._qrCache.size > 1200) {
                // delete oldest 200
                let i = 0;
                for (const k of this._qrCache.keys()) {
                    this._qrCache.delete(k);
                    if (++i >= 200) break;
                }
            }
            return url;
        },

        mmToPx(mm) {
            return (mm * 96) / 25.4;
        },

        computeQrPx(p) {
            const innerWpx = this.mmToPx(p.labelW - 2 * this.innerPadMm);
            const innerHpx = this.mmToPx(p.labelH - 2 * this.innerPadMm);
            const fontPx = this.mmToPx(this.fontMm);
            const gapPx = this.mmToPx(0.4);

            const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

            if (this.layout === "qr-only") {
                const avail = Math.min(innerWpx, innerHpx - gapPx);
                return clamp(avail, 18, Math.min(innerWpx, innerHpx));
            }

            if (this.layout === "col" || this.layout === "col-rev") {
                const avail = Math.min(innerWpx, innerHpx - fontPx * 1.35 - gapPx);
                return clamp(avail, 18, Math.min(innerWpx, innerHpx));
            }
            const reserve = Math.max(fontPx * 5.2, innerWpx * 0.45);
            const avail = Math.min(innerHpx, innerWpx - reserve - gapPx);
            return clamp(avail, 18, Math.min(innerWpx, innerHpx));
        },

        // ----- render -----
        renderNow(layoutAffects = true) {
            const p = this.getPreset();

            // build a key that decides if we must rebuild ALL labels
            // (typing in start/prefix/digits/sep affects labels; layout affects QR size too)
            const key = JSON.stringify({
                presetId: this.presetId,
                startNum: this.startNum,
                count: this.count,
                prefix: this.prefix,
                digits: this.digits,
                sep: this.sep,
                prefixPos: this.prefixPos,
                numberPos: this.numberPos,
                layout: this.layout,
                qrMode: this.qrMode,
                qrCustom: this.qrCustom,
                qrColor: this.qrColor,
                textColor: this.textColor,
                fontFamily: this.fontFamily,
                fontMm: this.fontMm,
                innerPadMm: this.innerPadMm,
                borderMm: this.borderMm,
                offsetX: this.offsetX,
                offsetY: this.offsetY,
            });

            // always rerender when key changes
            if (this._lastRenderKey === key) {
                this.scalePreview();
                return;
            }
            this._lastRenderKey = key;

            // apply CSS vars to preview grid and print grid
            const setVars = (gridEl) => {
                gridEl.style.setProperty("--cols", p.cols);
                gridEl.style.setProperty("--rows", p.rows);
                gridEl.style.setProperty("--labelW", `${p.labelW}mm`);
                gridEl.style.setProperty("--labelH", `${p.labelH}mm`);
                gridEl.style.setProperty("--padX", `${p.padX}mm`);
                gridEl.style.setProperty("--padY", `${p.padY}mm`);
                gridEl.style.setProperty("--gapX", `${p.gapX}mm`);
                gridEl.style.setProperty("--gapY", `${p.gapY}mm`);
                gridEl.style.setProperty("--offX", `${this.offsetX}mm`);
                gridEl.style.setProperty("--offY", `${this.offsetY}mm`);
                gridEl.style.setProperty("--innerPad", `${this.innerPadMm}mm`);
                gridEl.style.setProperty("--labelBorderW", `${this.borderMm}mm`);
                gridEl.style.setProperty("border-color", "rgba(0,0,0,.45)"); // var usage fix
                gridEl.style.setProperty("--fontMm", `${this.fontMm}mm`);
                gridEl.style.setProperty("--font-family", this.fontFamily);
                gridEl.classList.remove(
                    "layout-row",
                    "layout-row-rev",
                    "layout-col",
                    "layout-col-rev",
                    "layout-qr-only"
                );
            };

            const previewGrid = this.$refs.labelsGrid;
            const printGrid = document.getElementById("printGrid");
            setVars(previewGrid);
            setVars(printGrid);

            // fill preview full sheet with ALL labels (like before)
            // (this is heavy -> QR cache makes it usable; debounce avoids “spinning”)
            const total = p.cols * p.rows;
            const maxLabels = Math.max(
                1,
                Math.min(total, Number(this.count) || total)
            );
            const base = Number(this.startNum) || 0;

            const cls = this.layoutClass();
            const qrPx = Math.floor(this.computeQrPx(p));

            previewGrid.innerHTML = "";
            printGrid.innerHTML = "";

            // Create fragments for speed
            const fragPrev = document.createDocumentFragment();
            const fragPrint = document.createDocumentFragment();

            for (let i = 0; i < total; i++) {
                const labelPrev = document.createElement("div");
                labelPrev.className = "label";
                const contentPrev = document.createElement("div");
                contentPrev.className = `content ${cls}`;

                const labelPrint = document.createElement("div");
                labelPrint.className = "label";
                const contentPrint = document.createElement("div");
                contentPrint.className = `content ${cls}`;

                if (i < maxLabels) {
                    const n = base + i;
                    const text = this.buildText(n);
                    const qrVal = this.buildQrValue(text, n);

                    const txt1 = document.createElement("div");
                    txt1.className = "txt";
                    txt1.textContent = text;
                    txt1.style.color = this.textColor;

                    const qr1 = document.createElement("div");
                    qr1.className = "qr";
                    const img1 = document.createElement("img");
                    img1.alt = "QR";
                    img1.src = this.qrDataUrl(qrVal, qrPx);
                    img1.style.width = `${qrPx}px`;
                    img1.style.height = `${qrPx}px`;
                    qr1.appendChild(img1);

                    const txt2 = txt1.cloneNode(true);
                    const qr2 = qr1.cloneNode(false);
                    const img2 = img1.cloneNode(true);
                    qr2.appendChild(img2);

                    contentPrev.appendChild(txt1);
                    contentPrev.appendChild(qr1);

                    contentPrint.appendChild(txt2);
                    contentPrint.appendChild(qr2);
                }

                labelPrev.appendChild(contentPrev);
                labelPrint.appendChild(contentPrint);
                fragPrev.appendChild(labelPrev);
                fragPrint.appendChild(labelPrint);
            }

            previewGrid.appendChild(fragPrev);
            printGrid.appendChild(fragPrint);

            this.scalePreview();
            this.toast(this.t("toastRendered"), 900);
        },

        scalePreview() {
            // scale full A4 into preview frame; if previewMode='single' we still render full page,
            // but we visually mask to the 1st label via overlay/transform.
            const frame = this.$refs.previewFrame;
            const viewport = this.$refs.paperViewport;
            const sheet = this.$refs.sheetA4;

            if (!frame || !viewport || !sheet) return;

            // available size inside frame
            const rect = frame.getBoundingClientRect();
            const availW = Math.max(300, rect.width);
            const availH = Math.max(300, rect.height);

            // A4 in px at 96dpi approximation
            const a4Wpx = (210 * 96) / 25.4;
            const a4Hpx = (297 * 96) / 25.4;

            const s = Math.min(availW / a4Wpx, availH / a4Hpx);
            viewport.style.width = `${Math.floor(a4Wpx * s)}px`;
            viewport.style.height = `${Math.floor(a4Hpx * s)}px`;
            viewport.style.transform = `scale(${s})`;
            viewport.style.transformOrigin = "top left";
        },

        printNow() {
            this.toast(this.t("toastPrinting"), 900);
            // ensure latest render is in printGrid
            if (this.autoRefresh === false) this.renderNow(true);
            // open browser print dialog (like before)
            window.print();
        },

        calibrationNow() {
            // simple: render only borders (temporarily) for print to align,
            // but keep it minimal: just toast + print.
            this.toast(this.t("toastCal"), 900);

            document.body.classList.add("printing-calibration");

            // Give DOM time to update
            setTimeout(() => {
                window.print();
                // cleanup
                setTimeout(() => {
                    document.body.classList.remove("printing-calibration");
                }, 500);
            }, 50);
        },

        reset() {
            this.lang = "de";
            localStorage.setItem("lang", "de");
            this.theme = "dark";
            this.applyTheme();

            this.presetId = "L4731REV-25";
            this.startNum = 1;
            this.count = 189;
            this.prefix = "ASN";
            this.digits = 4;
            this.sep = "";
            this.prefixPos = "before";
            this.numberPos = "afterPrefix";
            this.layout = "row-rev";
            this.qrMode = "same";
            this.qrCustom = "{{text}}";
            this.qrColor = "#000000";
            this.textColor = "#000000";
            this.fontFamily = "sans-serif";
            this.fontMm = 3.0;
            this.innerPadMm = 0.6;
            this.borderMm = 0.2;
            this.offsetX = 0;
            this.offsetY = 0;

            this.autoRefresh = true;

            this._lastRenderKey = "";
            this.renderNow(true);
        },
    };
}
