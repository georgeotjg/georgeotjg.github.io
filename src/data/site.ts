// Site copy (English, direct verifiable register — updated December 2026).
// Public publications:
//   1. Methods paper (Zenodo v1.1.0, Nov 2026, doi:10.5281/zenodo.23603709, RG 417911204)
//   2. Vortex entry & rectification (Zenodo v1.0.0, Dec 2026, doi:10.5281/zenodo.25433001, RG 419606735)
// Private manuscripts (#3, #4, #5) are NOT disclosed with figures or numbers here.
// Thesis GGA+U calculations were run within the research group (proposed and analysed by Jorge).
// No phone number in HTML or public CV PDF.

export const site = {
  name: "Jorge Alfredo Robles Calderón",
  short: "Jorge Robles",
  role: "Physicist — experimental materials, scientific software & applied data",
  place: "Casanare / Bogotá, Colombia · open to remote, hybrid or relocation",
  degree: "B.Sc. Physics · Universidad Nacional de Colombia, 2026",
  email: "georgeotjg@gmail.com",
  github: "https://github.com/georgeotjg",
  linkedin: "https://www.linkedin.com/in/jorge-alfredo-robles-calderon/",
  orcid: "https://orcid.org/0009-0007-0557-0263",
  researchgate:
    "https://www.researchgate.net/publication/419606735_Vortex_entry_and_rectification_in_a_two-band_superconducting_box_screening_geometry_and_field",
  catalogue: "https://tecnimotos-villamil.vercel.app/",
  photo: "/img/jorge.jpg",
  ogImage: "/img/og-card.png",
  cvPdf: "/cv/Jorge_Robles_CV.pdf",
  thesisPdf: "/thesis/Robles_2026_ZnMgFe2O4_thesis.pdf",
  solverRepo: "https://github.com/georgeotjg/juliaTDGL",
  solverDocs: "https://georgeotjg.github.io/juliaTDGL/",
  paper1Doi: "https://doi.org/10.5281/zenodo.23603709",
  paper1Rg:
    "https://www.researchgate.net/publication/417911204_Silent_failure_modes_in_three-dimensional_two-band_time-dependent_Ginzburg-Landau_simulations_of_geometric_superconducting_diodes",
  paper2Rg:
    "https://www.researchgate.net/publication/419606735_Vortex_entry_and_rectification_in_a_two-band_superconducting_box_screening_geometry_and_field",
  paper2Doi: "https://doi.org/10.5281/zenodo.25433001",
  updated: "December 2026",
};

export const intro =
  "Experimental physicist working on oxide materials, 3D multiband superconductor simulation, computational optics, and geospatial/time-series data. Author of juliaTDGL and two open preprints.";

export const numbers = [
  { value: "2", label: "open preprints on 3D multiband superconducting diodes (Zenodo & ResearchGate)" },
  { value: "18", label: "silent failure modes documented in superconductor transport simulation, each with a test" },
  { value: "28.7×", label: "GPU step speedup on Tesla T4 in juliaTDGL v2.2.0 (insulating PCG, 216k cells)" },
  { value: "5.0 / 5.0", label: "B.Sc. experimental thesis in Zn–Mg spinel ferrites (Universidad Nacional de Colombia)" },
];

export const now = [
  "Two open preprints on 3D two-band superconducting diodes: numerical failure modes (Zenodo v1.1.0, doi:10.5281/zenodo.23603709) and vortex-entry rectification across screening, geometry, and field (Zenodo v1.0.0, doi:10.5281/zenodo.25433001).",
  "Public release v2.2.0 of juliaTDGL: rectangular Cartesian cells, open self-field boundaries, CUDA/CUFFT acceleration on GPU, and Lean 4 formalization of discrete gauge and symmetry identities.",
  "First-principles nonlinear optics of Weyl semimetals (Quantum ESPRESSO → Wannier90 → Julia and Octopus RT-TDDFT), validated on GaAs, TaAs (up to 96³ MP), and LaAlSi (40 Weyl nodes).",
  "Computational deflectometric lensmeter: virtual optical bench contrasted against Optiland and Prysm (median error cut from 0.103 D to 0.022 D across 57 simulated lenses); real smartphone RAW capture protocol ready.",
  "Applied data and physical diagnostics using public datasets: weather series QC (IDEAM/ERA5/Sentinel), hydraulic multi-fault diagnostics (2,205 cycles), solar/water-pumping scenarios, and a deployed GPS/PostGIS field platform.",
];

export const thesis = {
  title:
    "Combustion synthesis and structural and optical characterization of Zn₁₋ₓMgₓFe₂O₄ (x = 0, 0.5, 1.0), correlated with DFT calculations",
  short: "Zn₁₋ₓMgₓFe₂O₄ spinel ferrites",
  meta: "Bachelor's thesis (trabajo de grado) · Universidad Nacional de Colombia · 2026 · 152 pp · advisor D. A. Landínez Téllez · grade 5.0/5.0",
  note: "Laboratory work: synthesis of the series by glycine-assisted combustion, and characterization by X-ray diffraction with Rietveld refinement, SEM/EDX, and UV–Vis diffuse reflectance. Electronic structure: GGA+U band structures, with the treatment proposed and analysed in the thesis and the calculations run within the research group.",
  findings: [
    "Single-phase Fd3̄m solid solution across the series; Rietveld refinement tracks the lattice parameter with composition.",
    "Coherent domains of 20–26 nm (Scherrer; Williamson–Hall used as a diagnostic) and SEM grain size ~65 → ~81 nm.",
    "Direct optical gap of 1.88–1.91 eV, nearly independent of composition; revisiting a weak diffraction peak confirmed it was present in the undoped reference and corrected its interpretation.",
    "GGA+U band structures place the gap edge in the Fe–O subsystem, explaining why replacing Zn with Mg barely moves it.",
  ],
  followUp: "Diffraction analysis continues with whole-pattern simulation in GSAS-II.",
};

export const solver = {
  summary:
    "An open-source (MIT) three-dimensional multiband time-dependent Ginzburg–Landau and Maxwell solver written in Julia. Built from scratch with gauge-invariant link variables, open self-field magnetic boundaries, anisotropic bands, Kramer–Watts–Tobin relaxation, quasiparticle exchange, an interactive terminal launcher, and a browser 3D geometry editor.",
  highlights: [
    "Bit-for-bit parity against its Octave reference under matched library calls (max difference 0 across 32 arrays) and H_c3/H_c2 within 0.05% of 1.6946.",
    "Discrete gauge identities, algebraic consequences of mirror–conjugation symmetry, and parameterization consistency formalized in Lean 4.",
    "CUDA / KernelAbstractions GPU backend benchmarked on Tesla T4 (216,000 cells): 11.9× step speedup in the separable solver and 28.7× in insulating PCG; VRAM CUFFT reduces open-boundary refresh time from 40.97 s to 1.96 s across a full 6-rung current ladder.",
    "Automated CI via GitHub Actions; versioned historical suites (1.2: ~56,000 assertions; 2.0: 871; v2.2.0: dedicated CPU, GPU, TUI, and postprocessing suites).",
  ],
  benchmarks: [
    { solver: "Separable (SepSolver, 120×60×30)", cpu: "79.83 ms", gpu: "6.71 ms", speedup: "11.90×", diff: "8.88 × 10⁻¹⁶" },
    { solver: "Insulating PCG (GPCG, 9 iters)", cpu: "439.95 ms", gpu: "15.35 ms", speedup: "28.67×", diff: "1.03 × 10⁻⁹" },
    { solver: "Open-boundary refresh (6-rung ladder)", cpu: "40.97 s (FFTW)", gpu: "1.96 s (CUFFT)", speedup: "20.9×", diff: "5.05 × 10⁻¹³" },
  ],
  versions: [
    { tag: "v13.3", what: "Octave reference implementation (hash df37e31c), origin of the stored reference states." },
    { tag: "1.0–1.2", what: "Two-band public Julia releases (MIT): bit-for-bit Strict mode, implicit curl–curl production scheme (~3× faster at κ = 2, ~100× at κ = 25), ~56,000 test assertions, compressed checkpoints, TUI, and 3D shape editor." },
    { tag: "2.0", what: "Generalized N-band release: Josephson coupling matrix, per-band KWT relaxation, finite interband quasiparticle exchange, anisotropic bands, thermal noise, and sculpted vacuum samples (871-assertion suite)." },
    { tag: "2.2.0", what: "Current public release: rectangular Cartesian cells (independent dx, dy, dz), free-space open self-field boundaries (openbc.jl), CUDA/CUFFT acceleration in VRAM, updated TUI/editor, and physics/operations guides." },
  ],
};

export const paper1 = {
  kicker: "Preprint #1 · Methods & Validation",
  title:
    "Silent failure modes in three-dimensional two-band time-dependent Ginzburg–Landau simulations of geometric superconducting diodes",
  meta: "J. A. Robles-Calderón · Zenodo v1.1.0 (Nov 2026) · 19 pp · doi:10.5281/zenodo.23603709",
  summary:
    "Catalogues eighteen numerical and protocol traps where a 3D TDGL simulation converges to a plausible number that does not measure the physical quantity reported — and pairs every failure mode with a diagnostic test.",
  points: [
    "Core defect (M1): imposing a uniform phase on contact links cancels in the discrete curl, integrating the zero-current problem. Self-field (Ampère) injection and a line-unwrapped Josephson voltmeter replace it.",
    "Symmetry-exact diode control: mirror reflection composed with complex conjugation forces zero diode efficiency on symmetric samples (exact analytically; ~10⁻¹¹ in floating point).",
    "Honest bracketing: a notched box rectifies robustly in sign, while efficiency shifts from −47% (1 padding cell) to −21% [−33, −7] (8 cells) — reported as brackets rather than an unverified single value.",
  ],
};

export const paper2 = {
  kicker: "Preprint #2 · Vortex Entry, Geometry & Field",
  title: "Vortex entry and rectification in a two-band superconducting box: screening, geometry and field",
  meta: "J. A. Robles-Calderón · Zenodo v1.0.0 (Dec 2026) · 16 pp · doi:10.5281/zenodo.25433001",
  summary:
    "Resolves what carries dissipation in a notched two-band box across screening regimes (κ = 2 and 25), eight sample shapes, heating controls, and magnetic-field sweeps — separating onset asymmetry from voltage non-reciprocity.",
  points: [
    "Two distinct observables: onset efficiency (η) and settled-flow voltage non-reciprocity (σ_V) answer different physical questions and need not track each other.",
    "Microscopic mechanism at low field: single σ-band vortices nucleate at the notch tip (+J) and antivortices for −J while π carries supercurrent without slipping; the voltage asymmetry sits in the deterministic waiting time at the tip, not the transit.",
    "Geometry and field regimes (κ = 25): none of eight tested shapes outperforms the single reference notch at H = 0.030 H_c2, while raising the field shifts reverse entry to the flat face and opens a window reaching |η| = 59% [50, 68] at 0.090 H_c2 (distinct from σ_V ≈ 60% in flow at 0.030 H_c2; both model- and boundary-specific).",
  ],
};

export const figuresPaper1 = [
  {
    src: "/figs/paperI_diode_maps.png",
    alt: "Order-parameter maps of a notched sample at plus and minus current: dissipating and silent",
    caption: "|Ψσ|² of the notched box at J = ±0.050 J₀: vortices cross for +J (dissipating) and stay pinned for −J (silent).",
  },
  {
    src: "/figs/paperI_eta.png",
    alt: "Voltage versus current with both onsets bracketed, and diode efficiency brackets across systematics",
    caption: "Bracketed onsets (left) and efficiency under one verdict rule across mesh, thickness, and padding (right).",
  },
  {
    src: "/figs/paperI_mh_compare.png",
    alt: "Magnetization and vortex number versus field for two coherence-length ratios",
    caption: "Magnetization and vortex count versus field for two coherence-length ratios; at R = 4 nineteen vortices enter in one step.",
  },
  {
    src: "/figs/paperI_sym_ab.png",
    alt: "Asymmetry between plus and minus current in a symmetric sample, before and after a fix, down to machine precision",
    caption: "Mirror-symmetry control: fixing an index-range defect brings |V⁺| − |V⁻| down to the floating-point floor.",
  },
];

export const figuresPaper2 = [
  {
    src: "/figs/paperII_shapes.png",
    alt: "Eight superconducting sample shapes and their measured forward and reverse onset current brackets at H = 0.030 Hc2",
    caption: "Eight tested geometries at κ = 25, H = 0.030 H_c2: one entry point on one face suffices to reach the reference onset asymmetry; multiple teeth share load and lower efficiency.",
  },
  {
    src: "/figs/paperII_field.png",
    alt: "Onset efficiency magnitude and forward/reverse onset currents versus applied magnetic field up to 0.12 Hc2",
    caption: "Field sweep of the reference notch: reverse entry switches to the flat face and peaks at |η| = 59% [50, 68] at 0.090 H_c2 between the zero-current π and σ vortex entries.",
  },
];

export const figuresSolver = [
  {
    src: "/figs/solver_vortex.gif",
    alt: "Animation of the order-parameter density of a notched two-band box at plus and minus current",
    caption: "Mid-plane |Ψσ|² at H = 0.03 H_c2 and |J| = 0.44: +J drives repeated crossings while −J remains nearly silent.",
  },
  {
    src: "/figs/solver_editor_cable.png",
    alt: "Screenshot of the three-dimensional shape editor showing a grooved cable-like sample",
    caption: "Browser 3D geometry editor: grooved cable-like sample with transport current J, field H, and vortex-entry faces.",
  },
  {
    src: "/figs/solver_editor_slabs.png",
    alt: "Screenshot of the three-dimensional shape editor showing three stacked slabs separated by vacuum",
    caption: "Three stacked slabs separated by vacuum drawn in the same editor (supports independent dx, dy, dz in v2.2.0).",
  },
];

export const figuresWeyl = [
  {
    src: "/figs/taas_nodes.gif",
    alt: "Rotating view of the Brillouin zone of TaAs with its 24 Weyl nodes coloured by family and chirality",
    caption: "TaAs benchmark: 24 Weyl nodes of the Wannier model (PBE+SOC) by family and chirality; positions match Weng et al. (2015) within ~1%.",
  },
  {
    src: "/figs/taas_gap.gif",
    alt: "Log-scale band gap between the two crossing bands of TaAs across planes of constant kz",
    caption: "Crossing-band gap on constant-k_z planes (log scale, 1–2000 meV): dark spots mark proximity to Weyl nodes.",
  },
];

export const figuresOptics = [
  {
    src: "/figs/bench_distance.gif",
    alt: "Simulated photographs of a crossed fringe pattern seen through a positive spectacle lens at varying distances",
    caption: "Virtual optical bench: simulated camera views through a +3.00 D lens as lens–screen distance increases.",
  },
];

export const figuresData = [
  {
    src: "/figs/data_rainfall_qc.png",
    alt: "IDEAM station rainfall feed comparison in Trinidad, Casanare before and after UTC alignment alongside ERA5 and nearby Yopal station",
    caption: "IDEAM feed alignment in Trinidad, Casanare (public data): correcting the UTC offset gives an exact 241.1 mm match on 21 Aug 2026, while incomplete slots on 26 Aug and 2 Sep stay flagged instead of being zero-imputed.",
  },
  {
    src: "/figs/data_hydraulic_uci.png",
    alt: "Hydraulic test-bench fault diagnosis comparing thermal-shift generalization across intra-cycle features and validation split sensitivity on UCI 447",
    caption: "Hydraulic diagnostics on the UCI 447 bench (2,205 cycles): intra-cycle recovery windows raise weak-leakage recall under unseen 3% cooler conditions from 9.4% to 83.8%, while contiguous time splits expose accumulator generalization limits.",
  },
];

export const weyl = {
  status: "Ongoing research · 2026",
  summary:
    "First-principles shift and injection photocurrents in semiconductors and Weyl semimetals using a self-built Quantum ESPRESSO → Wannier90 → Julia pipeline alongside Octopus real-time TDDFT. Validated on a real-time lattice model, silicon, GaAs, TaAs (up to 96³ MP), and LaAlSi (40 Weyl nodes); extension to magnetic Weyl systems is in progress.",
  stack: "Quantum ESPRESSO · Wannier90 · Julia · Octopus RT-TDDFT · Python",
  highlights: [
    "Real-time Weyl lattice model reproduces quantized circular photogalvanic response (Tr β/β₀ = 1.014 on 96³) and isolates how non-local exchange breaks quantization at first order.",
    "GaAs shift current verified against literature and independently sign-checked with a real-time Wannier propagator (1–2% parity) plus an Octopus symmetry-null check on silicon.",
    "TaAs consolidated up to 96³ MP (24 Weyl nodes, linear conductivity kink near 28 meV, shift current benchmark against Osterhoudt et al.) and LaAlSi (80-spinor Wannier model, 40 Weyl nodes, conductivity peaks vs Kimura et al. 2026).",
  ],
  details: [
    "Own Julia tooling cross-checked across independent methods: exact sum-over-states shift current, real-time Wannier propagation with k-block checkpointing, and adaptive k-mesh Weyl-node finding with chirality.",
    "Octopus 16.4 tests on GaAs comparing frozen vs self-consistent HXC potential during time evolution, and time-resolution sensitivity checks on TaAs.",
    "All heavy ab initio workflows include deterministic batch checkpoint/restart and symmetry-null controls before interpreting nonlinear signals.",
  ],
};

export const optics = {
  status: "Computational validation · 2026",
  title: "Computational deflectometric lensmeter",
  summary:
    "A smartphone RAW camera and laptop screen measure spectacle lenses (sphere, cylinder, axis, and full power map) via transmission deflectometry. Because physical capture with real lenses is still pending, an end-to-end virtual optical bench simulates photographs and passes them through the exact same inverse solver.",
  highlights: [
    "Across 57 simulated single-vision lenses, a two-surface thick-lens fit at three lens–screen distances reduced median power-vector error from 0.103 D to 0.022 D compared with a thin-lens model (within ±0.12 D ISO tolerance across baseline cases).",
    "Handheld operation without a tripod: self-referencing by homography recovers pose and distance; validated against Optiland and Prysm optical libraries (32 automated pytest checks).",
    "Stress-tested in simulation against hand tremor, ambient light, dispersion, stacked/prismatic/polarized lenses, and tilt identifiability, with explicit quality alarms; real smartphone RAW protocol ready for physical testing.",
  ],
};

export const software = [
  {
    kicker: "Open source · Julia / CUDA / Lean 4",
    title: "juliaTDGL v2.2.0 — 3D multiband TDGL solver",
    body: "Three-dimensional multiband superconductor + Maxwell solver under MIT license: gauge-invariant links, open self-field boundaries, rectangular cells, CUDA/CUFFT GPU backend (up to 28.7× step speedup on Tesla T4), Lean 4 discrete identities, interactive TUI, browser 3D shape editor, and GitHub Actions CI.",
    tags: ["Julia", "CUDA/CUFFT", "Lean 4", "Python", "ParaView", "GitHub Actions"],
    link: "https://github.com/georgeotjg/juliaTDGL",
    docs: "https://georgeotjg.github.io/juliaTDGL/",
  },
  {
    kicker: "Paid · Deployed in production",
    title: "Geospatial field-data platform",
    body: "Mobile-friendly web application used in the field for surveys and territorial records: GPS-tagged forms with capture-time validation, local offline retry queue when connectivity drops, interactive Leaflet maps, and PostgreSQL/PostGIS spatial queries — configurable for new questionnaires without rewrites.",
    tags: ["Next.js", "TypeScript", "PostgreSQL/PostGIS", "Supabase", "Leaflet", "PWA"],
  },
  {
    kicker: "Applied data · Public datasets",
    title: "Weather time-series QC & geospatial pipelines",
    body: "Compared two IDEAM publications for the same weather station in Trinidad, Casanare, aligning 10-minute intervals and auditing coverage: all 375 complete comparable hours matched at reported precision (241.1 mm on 21 Aug 2026), while incomplete hours were flagged rather than treated as zero rainfall. Built reproducible Python/Airflow workflows with ERA5, Sentinel, PostGIS, DuckDB, and Grafana queries.",
    tags: ["Python", "SQL", "PostGIS", "Airflow", "DuckDB", "Grafana", "QGIS/GDAL"],
  },
  {
    kicker: "Applied physics · Open datasets",
    title: "Hydraulic diagnostics, energy & subsurface modeling",
    body: "Analyzed 2,205 cycles from a published experimental hydraulic test bench (UCI) for multi-fault diagnosis and dynamic pressure modeling (0.51–0.81 bar RMSE on out-of-calibration pressures). Evaluated 14 hypothetical solar-generation, water-pumping, and storage scenarios with explicit assumption separation, plus SEG-Y/SPS seismic QC and synthetic 2.5D resistivity inversion.",
    tags: ["Python", "SciPy", "scikit-learn", "Signal Analysis", "Energy Modeling", "SEG-Y"],
  },
  {
    kicker: "University · OAN (UNAL)",
    title: "Document ETL with OCR & local LLM validation",
    body: "Built a digitization and metadata-extraction workflow for historical and technical records at the National Astronomical Observatory: OCR combined with a locally hosted language model and schema rules that isolate ambiguous dates or authors for manual review before catalog loading.",
    tags: ["Python", "OCR", "Local LLM", "Data Quality", "ETL"],
  },
  {
    kicker: "Paid · Deployed web",
    title: "Commercial catalogue site (Tecnimotos)",
    body: "Responsive catalogue web application with direct WhatsApp quotation workflow, deployed and used by a local workshop.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    link: "https://tecnimotos-villamil.vercel.app/",
  },
];

export const practices = [
  "Every numerical upgrade is benchmarked against a locked reference state before adoption.",
  "Every reported physical or data effect includes a null or symmetry control where the signal must vanish.",
  "Missing data is flagged explicitly — never silently imputed as zero — and model assumptions are documented separately from inputs.",
  "Long simulations and pipelines are checkpointed, resumable, and reproducible from versioned configuration files.",
];

export const cv = {
  summary:
    "Experimental physicist (Universidad Nacional de Colombia, 2026) combining oxide synthesis and characterization, three-dimensional scientific simulation, and applied geospatial and time-series data workflows. Author of juliaTDGL (v2.2.0) and two open preprints on superconducting diodes.",
  seeking:
    "Open to R&D, scientific software, data/GIS analytics, materials/metrology laboratory roles, and funded graduate positions — remote, hybrid, or with relocation.",
  experience: [
    {
      role: "Administrative and Technical Assistant",
      org: "National Astronomical Observatory, Universidad Nacional de Colombia",
      when: "2023–2026",
      note: "Catalog digitization and OCR + local LLM metadata workflow with schema validation and ambiguity flagging.",
    },
    {
      role: "Extension and Technology-Transfer Assistant",
      org: "Department of Physics, Universidad Nacional de Colombia",
      when: "2024–2025",
      note: "Industry outreach, contact tracking, and technical service follow-up for physics laboratories.",
    },
    {
      role: "Academic and Scientific Support",
      org: "Universidad Nacional de Colombia",
      when: "2022–2025",
      note: "Paid student-assistant appointments (including Department of Statistics) and math/physics tutoring.",
    },
    {
      role: "Operations Coordinator (FDS/CDS)",
      org: "Iké Asistencia",
      when: "2023",
      note: "Roadside assistance dispatch, case verification, and service tracking.",
    },
  ],
  education: [
    {
      what: "B.Sc. in Physics",
      where: "Universidad Nacional de Colombia, Bogotá",
      when: "2019–2026",
      note: "Experimental materials thesis graded 5.0/5.0; cumulative GPA 4.0/5.0.",
    },
    {
      what: "Technical Degree in Administrative Assistance",
      where: "SENA, Regional Casanare",
      when: "Dec 2018",
      note: "",
    },
  ],
  skills: [
    {
      area: "Programming & Scientific",
      items: "Julia, Python (NumPy, SciPy, pandas, scikit-learn, PyTorch, Matplotlib), MATLAB/Octave, SQL, TypeScript, Bash, LaTeX, Typst",
    },
    {
      area: "Numerical & Verification",
      items: "Finite differences on staggered grids, gauge-invariant PDEs, IMEX/Krylov/PCG solvers, inverse problems, Lean 4 (discrete identities), CUDA/GPU computing, GitHub Actions CI",
    },
    {
      area: "Laboratory & First Principles",
      items: "Combustion synthesis, XRD & Rietveld/GSAS-II, SEM/EDX, UV–Vis diffuse reflectance; Quantum ESPRESSO, Wannier90, Octopus (RT-TDDFT), DFT+U analysis",
    },
    {
      area: "Data, GIS & Visualization",
      items: "PostgreSQL/PostGIS, DuckDB, Parquet/PyArrow, Airflow, Spark (independent projects), QGIS, GDAL, Leaflet; data visualization and dashboards (Grafana, Matplotlib, Leaflet, Advanced Excel)",
    },
    {
      area: "Web & Infrastructure",
      items: "Next.js, Supabase, Docker/Podman, Linux (Arch), Git, AWS, OCR & local LLM pipelines",
    },
    {
      area: "Languages",
      items: "Spanish (native), English (B2)",
    },
  ],
};
