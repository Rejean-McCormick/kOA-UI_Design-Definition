// Generated; do not edit.
export const appearance = {
  "schemaVersion": 1,
  "brand": {
    "primary": "#1E6864",
    "onPrimary": "#FFFFFF",
    "focusOnDark": "#87D8CF",
    "contrastInk": "#000000",
    "hover": "#195B57",
    "pressed": "#144D49"
  },
  "alignment": {
    "reference": "Kin City",
    "policy": "Proposed UI colors are usable in draft builds. An approved Kin City mapping is required for a release; proposed colors are not historical Kin City values."
  },
  "systems": {
    "orgo": {
      "label": "Orgo",
      "expression": "Operational",
      "companion": "#C49A55",
      "kinCitySector": null,
      "status": "proposed",
      "density": "compact",
      "companionName": "Amber Bronze",
      "effectiveCompanion": "#C49A55",
      "onCompanion": "#000000"
    },
    "ekole": {
      "label": "Ékole",
      "expression": "Learning",
      "companion": "#A7BC70",
      "kinCitySector": null,
      "status": "proposed",
      "density": "comfortable",
      "companionName": "Mineral Peridot",
      "effectiveCompanion": "#A7BC70",
      "onCompanion": "#000000"
    },
    "uckk": {
      "label": "UCKK",
      "expression": "Campus",
      "companion": "#CE8773",
      "kinCitySector": null,
      "status": "proposed",
      "density": "comfortable",
      "companionName": "Copper Rose",
      "effectiveCompanion": "#CE8773",
      "onCompanion": "#000000"
    },
    "konstellation": {
      "label": "Konstellation",
      "expression": "Cognitive",
      "companion": "#A99ADB",
      "kinCitySector": null,
      "status": "proposed",
      "density": "comfortable",
      "companionName": "Spectral Amethyst",
      "effectiveCompanion": "#A99ADB",
      "onCompanion": "#000000"
    },
    "konstellation-light": {
      "label": "Konstellation Light",
      "expression": "Lightweight cognitive",
      "companion": "#A99ADB",
      "kinCitySector": null,
      "status": "proposed",
      "density": "comfortable",
      "companionName": "Spectral Amethyst",
      "effectiveCompanion": "#A99ADB",
      "onCompanion": "#000000"
    }
  },
  "themes": {
    "light": {
      "canvas": "#F1F5F3",
      "surface": "#FFFFFF",
      "raised": "#E6EFEC",
      "text": "#142B29",
      "muted": "#465E5B",
      "line": "#BCCEC9",
      "controlLine": "#637D78",
      "focus": "#1E6864",
      "selection": "#D9EAE5",
      "crystalTint": "#E9F3F0",
      "status": {
        "success": "#236342",
        "warning": "#855000",
        "danger": "#A02535",
        "info": "#245E87"
      }
    },
    "dark": {
      "canvas": "#0D1C1B",
      "surface": "#142927",
      "raised": "#1C3835",
      "text": "#E8F3EF",
      "muted": "#B0C8C3",
      "line": "#34514D",
      "controlLine": "#779891",
      "focus": "#87D8CF",
      "selection": "#244743",
      "crystalTint": "#203D39",
      "status": {
        "success": "#91D9AA",
        "warning": "#F2C67C",
        "danger": "#FFADB4",
        "info": "#A4D6FA"
      }
    }
  },
  "tokens": {
    "fontUi": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
    "fontMono": "ui-monospace, SFMono-Regular, Consolas, monospace",
    "fontSize": "1rem",
    "lineHeight": "1.5",
    "radiusSmall": "6px",
    "radiusPanel": "12px",
    "radiusCapsule": "999px",
    "space1": "4px",
    "space2": "8px",
    "space3": "12px",
    "space4": "16px",
    "space5": "24px",
    "space6": "32px",
    "space7": "48px",
    "motionFast": "120ms",
    "motionNormal": "220ms",
    "motionSlow": "360ms",
    "motionEase": "cubic-bezier(.2,.75,.25,1)",
    "crystalBlur": "12px",
    "crystalOpacity": "88%",
    "targetSize": "44px",
    "densityCompact": "8px",
    "densityComfortable": "16px",
    "shadowRaised": "0 8px 24px rgb(0 0 0 / 0.12)",
    "shadowOverlay": "0 16px 48px rgb(0 0 0 / 0.22)"
  }
};
export function getSystem(id) { if (!Object.hasOwn(appearance.systems,id)) throw new Error(`Unknown kOA system: ${id}`); return appearance.systems[id]; }
export function getTheme(mode) { if (!Object.hasOwn(appearance.themes,mode)) throw new Error(`Unknown theme: ${mode}`); return appearance.themes[mode]; }
