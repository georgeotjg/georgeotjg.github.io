// Public web CV (English, NO phone number) — compiled with Typst 0.15+
// Compile: typst compile portafolio/scripts/cv_public.typ portafolio/public/cv/Jorge_Robles_CV.pdf

#set document(
  title: "Jorge Alfredo Robles Calderón — CV",
  author: "Jorge Alfredo Robles Calderón",
)

#set page(
  paper: "a4",
  margin: (top: 1.25cm, bottom: 1.25cm, left: 1.6cm, right: 1.6cm),
  footer: context [
    #set text(size: 7.5pt, fill: rgb("#675f54"), font: "Inter")
    #line(length: 100%, stroke: 0.4pt + rgb("#dfd4c3"))
    #v(2pt)
    #grid(
      columns: (1fr, auto),
      [Jorge Alfredo Robles Calderón · Public Web CV (December 2026)],
      [#counter(page).display("1 / 1", both: true)],
    )
  ],
)

#let ink = rgb("#24201c")
#let muted = rgb("#5e564c")
#let accent = rgb("#8c2f23")
#let rule = rgb("#d9ccb8")

#set text(font: "Inter", size: 8.5pt, fill: ink, lang: "en")
#set par(justify: false, leading: 0.50em)

#let sec(title) = {
  v(5pt)
  text(font: "Inter", size: 8.2pt, weight: "bold", fill: accent, tracking: 0.08em, upper(title))
  v(-4.5pt)
  line(length: 100%, stroke: 0.6pt + rule)
  v(3pt)
}

#let entry(title, meta, body) = {
  block(breakable: false)[
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      text(weight: "semibold", size: 8.9pt, fill: ink)[#title],
      text(size: 8.0pt, fill: muted)[#meta],
    )
    #v(1pt)
    #body
  ]
  v(3pt)
}

// Header
#block[
  #text(font: "Crimson", size: 22pt, weight: "bold", fill: ink)[Jorge Alfredo Robles Calderón]
  #v(-4pt)
  #text(size: 10pt, weight: "medium", fill: accent)[Physicist · Experimental Materials, Scientific Software & Applied Data]
  #v(2pt)
  #text(size: 8.3pt, fill: muted)[
    Casanare / Bogotá, Colombia · Open to remote, hybrid, or relocation\
    #link("mailto:georgeotjg@gmail.com")[georgeotjg\@gmail.com] ·
    #link("https://georgeotjg.github.io")[georgeotjg.github.io] ·
    #link("https://github.com/georgeotjg")[GitHub] ·
    #link("https://www.linkedin.com/in/jorge-alfredo-robles-calderon/")[LinkedIn] ·
    #link("https://orcid.org/0009-0007-0557-0263")[ORCID] ·
    #link("https://www.researchgate.net/publication/419606735_Vortex_entry_and_rectification_in_a_two-band_superconducting_box_screening_geometry_and_field")[ResearchGate]
  ]
]

#sec("Profile")
Experimental physicist (Universidad Nacional de Colombia, 2026) combining oxide synthesis and characterization, three-dimensional scientific simulation, and applied geospatial and time-series data workflows. Author of *juliaTDGL*, an open-source 3D multiband superconductor solver, and two public preprints on superconducting diode simulation and vortex entry. Open to R&D, scientific software, data/GIS, materials metrology, and funded graduate research roles.

#sec("Publications (Preprints — Single Author)")
- *Vortex entry and rectification in a two-band superconducting box: screening, geometry and field*, J. A. Robles-Calderón, Zenodo v1.0.0 (Dec 2026), 16 pp · #link("https://doi.org/10.5281/zenodo.25433001")[doi:10.5281/zenodo.25433001] · #link("https://www.researchgate.net/publication/419606735_Vortex_entry_and_rectification_in_a_two-band_superconducting_box_screening_geometry_and_field")[ResearchGate]. Separates dissipation-onset asymmetry ($eta$) from settled-flow voltage non-reciprocity ($sigma_V$) across screening regimes, eight geometries, and magnetic field sweeps ($|eta| = 59%$ $[50, 68]$ at $0.090 H_(c 2)$ in the model; $sigma_V approx 60%$ at $0.030 H_(c 2)$).
- *Silent failure modes in three-dimensional two-band time-dependent Ginzburg–Landau simulations of geometric superconducting diodes*, J. A. Robles-Calderón, Zenodo v1.1.0 (Nov 2026), 19 pp · #link("https://doi.org/10.5281/zenodo.23603709")[doi:10.5281/zenodo.23603709] · #link("https://www.researchgate.net/publication/417911204_Silent_failure_modes_in_three-dimensional_two-band_time-dependent_Ginzburg-Landau_simulations_of_geometric_superconducting_diodes")[ResearchGate]. Documents 18 silent failure modes (M1–M18), each paired with an automated test, and brackets diode efficiency across boundary padding without claiming a converged value.

#sec("Selected Scientific Software & Physics Research")

#entry(
  [juliaTDGL — 3D Multiband Superconductor Solver (#link("https://github.com/georgeotjg/juliaTDGL")[GitHub] · #link("https://georgeotjg.github.io/juliaTDGL/")[Docs])],
  [Open source (MIT) · v2.2.0],
  [
    Designed, implemented, and validated a 3D multiband TDGL + Maxwell solver in Julia with gauge-invariant link variables, open self-field boundaries, anisotropic bands, Kramer–Watts–Tobin relaxation, quasiparticle exchange, interactive TUI, and browser 3D shape editor.
    #v(1.5pt)
    - *Validation & formal checks:* bit-for-bit parity against the Octave reference under matched calls; $H_(c 3) \/ H_(c 2)$ within 0.05%; discrete gauge identities and symmetry consequences formalized in Lean 4; automated CI via GitHub Actions.
    - *GPU acceleration:* CUDA/KernelAbstractions backend measured on Tesla T4 (11.9× step speedup in separable solver, 28.7× in insulating PCG; VRAM CUFFT reduces open-boundary refresh from 41.0 s to 1.96 s across a 6-rung ladder).
  ]
)

#entry(
  [Zn#sub[1−x]Mg#sub[x]Fe#sub[2]O#sub[4] Spinel Ferrites — Experimental B.Sc. Thesis (Grade 5.0 / 5.0)],
  [UNAL · 2026 · 152 pp],
  [
    Advisor: D. A. Landínez Téllez. Synthesized the $x = 0, 0.5, 1.0$ series by glycine-assisted combustion and characterized structure, morphology, and optics via XRD/Rietveld (GSAS-II/HighScore), SEM/EDX, and UV–Vis diffuse reflectance. Automated peak and optical-gap fits in Python: single-phase $F d overline(3) m$ spinels, 20–26 nm coherent domains, direct optical gap 1.88–1.91 eV. Proposed and interpreted GGA+U band-structure analysis (calculations performed within the research group), linking gap invariance to the Fe–O subsystem.
  ]
)

#entry(
  [Nonlinear Optics of Weyl Semimetals (TDDFT & Wannier)],
  [Independent research · 2026],
  [
    Built a Quantum ESPRESSO $->$ Wannier90 $->$ Julia pipeline alongside Octopus real-time TDDFT. Reproduced quantized circular photogalvanic response in a real-time lattice model, silicon symmetry-null control in Octopus, GaAs shift current, TaAs (24 Weyl nodes, converged to 96#super[3] MP), and LaAlSi (40 Weyl nodes, optical conductivity against literature). Extension to magnetic Weyl systems ongoing.
  ]
)

#entry(
  [Computational Deflectometric Lensmeter],
  [Computational design · 2026],
  [
    Virtual optical bench and physics-based inverse solver (nonparaxial ray tracing, homographies, PCG/DCT wavefront reconstruction, thick-lens fitting) for measuring spectacle prescriptions with a smartphone RAW camera and laptop display. Across 57 simulated single-vision lenses, two-surface fitting at three distances cut median power-vector error from 0.103 D to 0.022 D (within ±0.12 D in baseline cases); contrasted against Optiland and Prysm (32 pytest checks). Physical validation with real lenses pending.
  ]
)

#pagebreak()

#sec("Applied Data, Geospatial & Engineering Projects")

#entry(
  [Geospatial Field-Data Platform],
  [Paid · Deployed in production],
  [
    Designed and deployed a mobile-friendly web platform with GPS-tagged forms, input validation at capture, local offline retry queue for low-connectivity areas, spatial queries, and interactive maps. Built with Next.js, TypeScript, Supabase (PostgreSQL/PostGIS), and Leaflet.
  ]
)

#entry(
  [Weather Time-Series Quality Control & Regional Data Pipelines],
  [Independent · Public data],
  [
    Compared two IDEAM publications for the same station in Trinidad, Casanare, aligning 10-minute intervals and auditing coverage: all 375 complete comparable hours matched at data precision (241.1 mm on 21 Aug 2026 after cut alignment), while incomplete hours on 26 Aug were explicitly flagged rather than imputed as zero rain. Integrated station APIs, ERA5 reanalysis, and Sentinel imagery with Python, Airflow DAGs, PostGIS spatial queries, DuckDB, and Grafana dashboard queries.
  ]
)

#entry(
  [Hydraulic Fault Diagnosis, Energy Modeling & Applied Geophysics],
  [Independent · Open data],
  [
    Analyzed 2,205 cycles of a published experimental hydraulic test bench (UCI) for multi-fault diagnosis and pressure modeling (0.51–0.81 bar RMSE on pressure conditions excluded from fitting). Modeled 14 hypothetical solar-generation, pumping, and water-storage scenarios with explicit assumption separation. Reviewed seismic survey headers/geometry (SEG-Y/SPS) and evaluated synthetic 2.5D electrical resistivity inversion.
  ]
)

#entry(
  [Commercial Catalogue Web Application (#link("https://tecnimotos-villamil.vercel.app/")[tecnimotos-villamil.vercel.app])],
  [Paid · Deployed],
  [
    Responsive product catalogue with WhatsApp quotation flow built with Next.js, TypeScript, Tailwind CSS, and Vercel.
  ]
)

#sec("Experience")

#entry(
  [Administrative and Technical Assistant — National Astronomical Observatory (OAN), UNAL],
  [2023 – 2026],
  [
    Digitized and structured historical and technical documents into searchable catalog records. Built an OCR + local LLM metadata extraction workflow with schema validation rules that isolate ambiguous dates or authors for manual review before loading.
  ]
)

#entry(
  [Extension and Technology-Transfer Assistant — Department of Physics, UNAL],
  [2024 – 2025],
  [
    Identified industry partners for physics laboratory R&D and testing services; organized contact records and tracked technical service requests.
  ]
)

#entry(
  [Academic & Scientific Support — Universidad Nacional de Colombia],
  [2022 – 2025],
  [
    Paid student-assistant appointments across academic, technical, and administrative tasks (including the Department of Statistics); private math/physics tutoring.
  ]
)

#entry(
  [Operations Coordinator (FDS/CDS) — Iké Asistencia],
  [2023],
  [
    Coordinated roadside assistance requests for insured drivers (designated drivers, tow dispatch, incident tracking) using internal operations platforms.
  ]
)

#sec("Education")

#entry(
  [B.Sc. in Physics — Universidad Nacional de Colombia, Bogotá],
  [2019 – 2026],
  [
    Experimental materials thesis graded *5.0 / 5.0*; cumulative GPA *4.0 / 5.0*.
  ]
)

#entry(
  [Technical Degree in Administrative Assistance — SENA, Regional Casanare],
  [Dec 2018],
  []
)

#sec("Technical Skills")

#grid(
  columns: (3.4cm, 1fr),
  row-gutter: 3.5pt,
  column-gutter: 8pt,
  text(weight: "semibold")[Programming & Scientific], [Julia, Python (NumPy, SciPy, pandas, scikit-learn, PyTorch, Matplotlib), MATLAB/Octave, SQL, TypeScript, Bash, LaTeX, Typst],
  text(weight: "semibold")[Numerical & Verification], [Finite differences on staggered grids, gauge-invariant PDEs, IMEX/Krylov/PCG solvers, inverse problems, Lean 4 (discrete identities), CUDA/GPU computing, GitHub Actions CI],
  text(weight: "semibold")[Laboratory & First Principles], [Combustion synthesis, XRD & Rietveld/GSAS-II, SEM/EDX, UV–Vis diffuse reflectance; Quantum ESPRESSO, Wannier90, Octopus (RT-TDDFT), DFT+U analysis],
  text(weight: "semibold")[Data, GIS & Visualization], [PostgreSQL/PostGIS, DuckDB, Parquet/PyArrow, Airflow, Spark (independent projects), QGIS, GDAL, Leaflet; data visualization and dashboards (Grafana, Matplotlib, Leaflet, Advanced Excel)],
  text(weight: "semibold")[Web & Infrastructure], [Next.js, Supabase, Docker/Podman, Linux (Arch), Git, AWS, OCR & local LLM pipelines],
  text(weight: "semibold")[Languages], [Spanish (native) · English (B2)],
)
