export const LINKS = [
  { l: "GitHub", h: "https://github.com/Engineering007" },
  { l: "LinkedIn", h: "https://www.linkedin.com/in/jacob-roohr4227/" },
  { l: "MakerWorld", h: "https://makerworld.com/en/@Engineering007" },
];

export const STATUS_COLORS = { "In Progress": "#facc15", Shipped: "#4ade80", Concept: "#475569" };

export const PROJECTS = [
  { id: 9, slug: "ar-glasses", page: true, title: "AR Origami Coach", desc: "See-through glasses that draw the next paper fold onto the sheet and use a camera to confirm each fold. Live run: 8 of 9 bird steps confirmed (one wearer, one run).", tags: ["AR", "Computer Vision", "Unity"], status: "In Progress", color: "#22d3ee", link: "" },
  { id: 1, title: "SoilIQ", desc: "Handheld Bluetooth NPK probe with GPS-tagged soil heatmaps and fertilizer prescription app. Planned; autonomous rover for v2.", tags: ["ESP32-S3", "BLE", "AgTech"], status: "Concept", color: "#4ade80", link: "" },
  { id: 8, title: "Combat Robotics", desc: "WPI antweight combat robotics competitor. Designed and built 3 iterations of 'Flipside', a compact drum-spinner bot, over one year of competition.", tags: ["CAD", "3D Printing", "Robotics"], status: "Shipped", color: "#ef4444", link: "https://cad.onshape.com/documents/f3146e3a7326c5b10bd9acf1/w/afcc8312760897c49b937213/e/d0fdf6fa352d069efdcc6030" },
  { id: 7, title: "SideStand", desc: "3D-printed laptop stand that holds a laptop on its side behind the monitor, freeing desk space and improving cooling. Prototyped for three laptop models.", tags: ["3D Printing", "CAD", "Hardware"], status: "In Progress", color: "#3b82f6", link: "https://makerworld.com/en/@Engineering007" },
  { id: 10, slug: "reactor-core", page: true, title: "Reactor Core", desc: "A 3 lb NHRL meltybrain combat robot whose whole body spins at about 2,300 RPM. Designed and simulated; not yet built. All figures are estimated or simulated.", tags: ["KiCad", "Firmware", "Simulation"], status: "In Progress", color: "#f97316", link: "" },
  { id: 3, slug: "magclip", page: true, title: "MagClip", desc: "A magnetic clip for barbells that measures rep count, bar speed and range of motion over Bluetooth. Concept and early design; not yet built or tested.", tags: ["IMU", "BLE", "FitTech"], status: "In Progress", color: "#f472b6", link: "" },
  { id: 11, slug: "suitcase-laser", page: true, title: "Suitcase Laser / Vinyl Cutter", desc: "A laser cutter and a vinyl cutter in one carry-on case with a camera to line up designs. Planned and costed, not built; the original laser diode does not yet fire.", tags: ["GRBL", "Raspberry Pi", "Design"], status: "In Progress", color: "#eab308", link: "" },
  { id: 2, title: "HomeDry", desc: "Predictive mold detection for homes: ML-driven sensor fusion flagging moisture risk before visible damage occurs.", tags: ["IoT", "ML", "Sensors"], status: "Concept", color: "#38bdf8", link: "" },
  { id: 4, title: "Ambient AI", desc: "AR headset on Project North Star with ambient AI cognitive architecture and privacy-first local inference.", tags: ["AR", "AI", "ESP32"], status: "Concept", color: "#a78bfa", link: "" },
  { id: 5, title: "Kitchen AI Puck", desc: "Countertop AI device with interactive projection and spatially adaptive UI.", tags: ["Projector", "AI", "Hardware"], status: "Concept", color: "#fb923c", link: "" },
  { id: 6, title: "DFM Analyzer", desc: "3D file to instant manufacturing quote with AI design-for-manufacturing analysis.", tags: ["Software", "AI", "Mfg"], status: "Concept", color: "#34d399", link: "" },
];
