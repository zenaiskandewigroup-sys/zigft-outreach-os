/* =========================================================================
   ZIGFT OUTREACH OS — KONFIGURASI & STATE PUSAT
   ========================================================================= */
const ZIGFT_CONFIG = {
  LOGO_PATH: "./logo.png"
};

const CATEGORY_META = {
  arsitektur: {
    key: "arsitektur",
    shortTitle: "Biro Arsitek",
    fullTitle: "Biro Arsitek",
    subtitle: "Riwayat prospek Studio & Konsultan Biro Arsitek (5 Bubble)",
    icon: "🏛️"
  },
  interior: {
    key: "interior",
    shortTitle: "Design Interior",
    fullTitle: "Design Interior",
    subtitle: "Riwayat prospek Kontraktor & Studio Design Interior",
    icon: "🛋️"
  },
  wo: {
    key: "wo",
    shortTitle: "WO",
    fullTitle: "Wedding Organizer",
    subtitle: "Riwayat prospek Wedding Organizer & Dekorasi",
    icon: "💍"
  },
  vf: {
    key: "vf",
    shortTitle: "VF",
    fullTitle: "Vendor Furniture",
    subtitle: "Riwayat prospek Vendor Furniture & Kitchen Set",
    icon: "🪑"
  }
};

const DEFAULT_DEMOS = {
  wo: "https://senaya-sandy.vercel.app/",
  vf: "https://spandawa.vercel.app/",
  interior: "https://spandawa.vercel.app/",
  arsitektur: "https://v0-sena-studio.vercel.app/"
};

const STORAGE_KEYS = {
  TEMPLATES_V1: "zigft_outreach_templates_v1",
  TEMPLATES: "zigft_outreach_templates_v2",
  HISTORY: "zigft_outreach_history_v1",
  SB_CONFIG: "zigft_outreach_sb_v1",
  WO_DEMO: "zigft_wo_demo_url_v1",
  VF_DEMO: "zigft_vf_demo_url_v1"
};

const BUBBLE_TEXT_MAP = {};

let state = {
  templates: [],
  history: [],
  activePipeline: "arsitektur",
  arsitekturSubtype: "arsitektur",
  vfwoSubtype: "wo",
  selectedTime: "pagi",
  selectedTemplateId: "",
  tplFormPipeline: "arsitektur",
  activeCategoryHistory: "arsitektur",
  catPipelineFilter: "all",
  storageMode: "local",
  ccCategory: "wo",
  ccTime: "pagi",
  ccCondition: "noweb",
  activeDetailId: null
};
