/* Mechanical engineering catalog, continued: MSc-level, PhD-level and exam-preparation
   courses, with their English text. The other languages are in
   data-mechanical-grad.<lang>.js. Courses in data-mechanical.js are the BSc level. */
window.FAZAYAH.mechanical.push(
  {
    code: "ME-501", program: "msc", level: "advanced", weeks: 12, lessons: 84, projects: 3,
    stack: ["Tensor calculus", "Partial differential equations", "Numerical linear algebra", "Python (NumPy, SciPy)"],
    t: { en: {
      title: "Advanced Engineering Mathematics and Numerical Methods",
      summary: "Build the mathematical and computational tools that every graduate course in mechanics, fluids and heat depends on.",
      prereq: "A BSc in engineering or ME-103, ME-201 and ME-203, with calculus, linear algebra and ordinary differential equations.",
      outcome: "Your own solvers for a boundary-value problem and a time-dependent partial differential equation, verified against exact solutions.",
      modules: [
        ["Linear algebra for engineers", "Vector spaces, eigenvalue problems, singular value decomposition, conditioning of linear systems"],
        ["Vector and tensor calculus", "Index notation, tensors and their invariants, gradient, divergence and curl, integral theorems"],
        ["Ordinary differential equations", "Systems of equations, phase plane and stability, Sturm–Liouville problems, special functions"],
        ["Partial differential equations", "Classification; heat, wave and Laplace equations; separation of variables; Fourier and Laplace transforms; Green's functions"],
        ["Variational and perturbation methods", "Calculus of variations, weak forms, regular and singular perturbation, boundary-layer expansions"],
        ["Numerical methods", "Direct and iterative linear solvers, finite differences, time integration and stability, spectral methods, error and convergence"]
      ]
    } }
  },
  {
    code: "ME-502", program: "msc", level: "advanced", weeks: 12, lessons: 80, projects: 3,
    stack: ["Stress and strain tensors", "Constitutive models", "Airy stress function", "Energy methods"],
    t: { en: {
      title: "Continuum Mechanics and Elasticity",
      summary: "Describe deformation and stress in any material with one consistent theory, then solve the classical problems of elasticity.",
      prereq: "ME-201 and ME-501.",
      outcome: "Analytical solutions to three elasticity problems, including a stress concentration and a contact problem, compared with finite element results.",
      modules: [
        ["Kinematics of deformation", "Motion and deformation gradient, strain measures, rates of deformation, compatibility"],
        ["Stress and balance laws", "Cauchy stress, Piola–Kirchhoff stresses, conservation of mass, momentum and energy, the entropy inequality"],
        ["Constitutive theory", "Frame indifference, material symmetry, linear elasticity, hyperelasticity, Newtonian fluids"],
        ["Plane problems in elasticity", "Plane stress and plane strain, Airy stress function, stress concentration at holes and notches"],
        ["Torsion, bending and contact", "Saint-Venant torsion, bending of plates, Hertz contact"],
        ["Energy and variational principles", "Virtual work, minimum potential energy, Castigliano's theorems, Rayleigh–Ritz method"]
      ]
    } }
  },
  {
    code: "ME-503", program: "msc", level: "advanced", weeks: 12, lessons: 82, projects: 3,
    stack: ["Navier–Stokes equations", "Boundary-layer theory", "Shock relations", "Hydrodynamic stability"],
    t: { en: {
      title: "Advanced Fluid Dynamics",
      summary: "Go from the governing equations to viscous, inviscid and compressible flows, and to the point where flows become unstable.",
      prereq: "ME-203 and ME-501.",
      outcome: "A complete analysis of one flow, analytical and numerical: its boundary layer, its stability and its losses.",
      modules: [
        ["Governing equations", "Derivation of the Navier–Stokes equations, vorticity dynamics, scaling and dimensionless groups"],
        ["Exact and low-Reynolds-number solutions", "Couette and Poiseuille flows, Stokes flow, lubrication theory"],
        ["Potential flow", "Stream function and velocity potential, complex potential, lift and circulation, thin-aerofoil theory"],
        ["Boundary layers", "Prandtl's equations, Blasius and Falkner–Skan solutions, integral methods, separation"],
        ["Compressible flow", "Isentropic flow, normal and oblique shocks, expansion fans, flow with friction and heat transfer, nozzles"],
        ["Stability and transition", "Linear stability theory, the Orr–Sommerfeld equation, Kelvin–Helmholtz and Rayleigh–Taylor instabilities, routes to turbulence"]
      ]
    } }
  },
  {
    code: "ME-504", program: "msc", level: "advanced", weeks: 11, lessons: 74, projects: 3,
    stack: ["Statistical thermodynamics", "Chemical equilibrium", "Chemical kinetics", "Cantera"],
    t: { en: {
      title: "Advanced Thermodynamics and Combustion",
      summary: "Connect molecular behaviour to engineering properties, then analyse reacting flows, flames and their emissions.",
      prereq: "ME-202 and ME-501.",
      outcome: "A model of a combustor: equilibrium products, flame temperature, flame speed and pollutant formation, with a sensitivity study.",
      modules: [
        ["Thermodynamic relations and real fluids", "Maxwell relations, equations of state, departure functions, phase equilibrium of mixtures"],
        ["Statistical thermodynamics", "Microstates and entropy, partition functions, properties of ideal gases, kinetic theory"],
        ["Chemical thermodynamics", "Stoichiometry, enthalpy of formation, adiabatic flame temperature, chemical equilibrium"],
        ["Chemical kinetics", "Reaction rates, chain reactions, reaction mechanisms and their reduction, ignition"],
        ["Flames", "Laminar premixed and diffusion flames, flame speed, flammability limits, turbulent combustion regimes"],
        ["Engines, emissions and low-carbon fuels", "Formation of nitrogen oxides and soot, after-treatment, hydrogen, ammonia and synthetic fuels"]
      ]
    } }
  },
  {
    code: "ME-505", program: "msc", level: "advanced", weeks: 11, lessons: 74, projects: 3,
    stack: ["Similarity solutions", "Radiative transfer equation", "Mass transfer analogy", "OpenFOAM"],
    t: { en: {
      title: "Advanced Heat and Mass Transfer",
      summary: "Solve conduction, convection, radiation and mass transfer problems that the undergraduate correlations cannot handle.",
      prereq: "ME-302 and ME-501. ME-503 is recommended.",
      outcome: "A thermal design study of a cooling system combining analysis, numerical simulation and an uncertainty estimate.",
      modules: [
        ["Multidimensional and transient conduction", "Separation of variables, integral transforms, moving boundaries and phase change, inverse problems"],
        ["Laminar convection", "Energy equation, similarity and integral solutions, internal flows, natural convection"],
        ["Turbulent convection", "Reynolds analogy, eddy diffusivity, wall functions, heat transfer enhancement"],
        ["Radiation", "Spectral and directional properties, enclosure analysis, participating media, the radiative transfer equation"],
        ["Mass transfer", "Fick's law, diffusion with convection, the heat and mass transfer analogy, evaporation and drying"],
        ["Phase change and two-phase heat transfer", "Nucleate and flow boiling, condensation, critical heat flux, heat pipes and electronics cooling"]
      ]
    } }
  },
  {
    code: "ME-506", program: "msc", level: "advanced", weeks: 11, lessons: 76, projects: 3,
    stack: ["Lagrange's equations", "Method of multiple scales", "Random vibration", "Multibody simulation"],
    t: { en: {
      title: "Advanced Dynamics and Nonlinear Vibrations",
      summary: "Model multibody systems with analytical mechanics and understand vibration when linear theory stops working.",
      prereq: "ME-303 and ME-501.",
      outcome: "Equations of motion and a simulation for a multibody machine, and a nonlinear vibration analysis showing jump and bifurcation behaviour.",
      modules: [
        ["Three-dimensional rigid-body dynamics", "Rotation matrices, Euler angles and quaternions, Euler's equations, gyroscopic effects"],
        ["Analytical mechanics", "Generalized coordinates, constraints, Lagrange's equations, Hamilton's principle"],
        ["Vibration of continuous systems", "Strings, rods, beams and plates, modal expansion, approximate methods"],
        ["Nonlinear vibration", "The Duffing oscillator, perturbation methods, jump phenomena, parametric and self-excited vibration"],
        ["Stability, bifurcation and chaos", "Phase portraits, Lyapunov stability, bifurcations, Poincaré maps"],
        ["Random vibration and rotor dynamics", "Power spectral density, response to random loads, whirl and critical speeds, the Campbell diagram"]
      ]
    } }
  },
  {
    code: "ME-507", program: "msc", level: "advanced", weeks: 11, lessons: 74, projects: 3,
    stack: ["Stress intensity factor", "J-integral", "Paris law", "Classical laminate theory"],
    t: { en: {
      title: "Fracture, Fatigue and Composite Materials",
      summary: "Predict when cracked and cyclically loaded structures fail, and design with fibre-reinforced composites.",
      prereq: "ME-201 and ME-301. ME-502 is recommended.",
      outcome: "A damage-tolerance assessment of a cracked component and a composite laminate designed and checked against failure criteria.",
      modules: [
        ["Linear elastic fracture mechanics", "Energy release rate, stress intensity factors, fracture toughness and how it is tested"],
        ["Elastic–plastic fracture", "Crack-tip plasticity, crack-tip opening displacement, the J-integral, resistance curves"],
        ["Fatigue crack growth", "The Paris law, crack closure, variable-amplitude loading, damage-tolerant design"],
        ["Advanced fatigue", "Strain-life methods, multiaxial fatigue, fatigue of welds, very-high-cycle fatigue"],
        ["Mechanics of composites", "Micromechanics, lamina stiffness, classical laminate theory, hygrothermal effects"],
        ["Failure and manufacture of composites", "Failure criteria, delamination, impact damage, manufacturing processes, non-destructive inspection"]
      ]
    } }
  },
  {
    code: "ME-508", program: "msc", level: "advanced", weeks: 11, lessons: 76, projects: 3,
    stack: ["State-space design", "Kalman filter", "Model predictive control", "ROS 2 and Gazebo"],
    t: { en: {
      title: "Modern Control, Estimation and Robotics",
      summary: "Design multivariable controllers and estimators, and apply them to robot manipulators and mobile robots.",
      prereq: "ME-303 and ME-305, with linear algebra.",
      outcome: "A state estimator and optimal controller for a robot, tested in simulation with noise, disturbances and model error.",
      modules: [
        ["State-space analysis", "Controllability and observability, canonical forms, pole placement, observers"],
        ["Optimal control", "The linear quadratic regulator, the minimum principle, dynamic programming"],
        ["Estimation", "Least squares, the Kalman filter, extended and unscented filters, sensor fusion"],
        ["Robust and nonlinear control", "Uncertainty and robustness margins, H-infinity control in outline, Lyapunov design, feedback linearization, sliding-mode control"],
        ["Model predictive control", "Receding-horizon optimization, constraints, stability, real-time implementation"],
        ["Robot dynamics and control", "Manipulator dynamics, computed-torque and impedance control, localization and mapping in outline"]
      ]
    } }
  },
  {
    code: "ME-509", program: "msc", level: "advanced", weeks: 10, lessons: 60, projects: 2,
    stack: ["Design of experiments", "Uncertainty analysis", "Literature review", "LaTeX and reference managers"],
    t: { en: {
      title: "Research Methods and the MSc Thesis",
      summary: "Plan, carry out and write up a piece of research to the standard of a master's thesis.",
      prereq: "Any four courses at MSc level.",
      outcome: "A thesis proposal, a literature review, and a complete thesis-style report on a project of your own.",
      modules: [
        ["Framing a research question", "Finding a gap, objectives and hypotheses, scope, ethics and research integrity"],
        ["Literature review", "Searching databases, reading critically, managing references, writing a review"],
        ["Experimental design", "Design of experiments, instrumentation and calibration, measurement uncertainty"],
        ["Data analysis", "Statistical inference, regression, hypothesis tests, reproducible analysis"],
        ["Modelling studies", "Verification and validation, sensitivity analysis, reporting simulation work"],
        ["Writing and defending", "Thesis structure, figures and tables, academic writing, presenting and answering questions"]
      ]
    } }
  },
  {
    code: "ME-701", program: "phd", level: "advanced", weeks: 12, lessons: 72, projects: 2,
    stack: ["Reynolds-averaged equations", "Kolmogorov theory", "Large-eddy simulation", "Direct numerical simulation data"],
    t: { en: {
      title: "Turbulence: Theory, Modelling and Simulation",
      summary: "Study turbulence from its statistical foundations to the models and simulations used in current research.",
      prereq: "ME-503.",
      outcome: "A critical comparison of turbulence models against direct numerical simulation data for one flow, written as a research paper.",
      modules: [
        ["Statistical description", "Averaging, correlations and spectra, the Reynolds-averaged equations, the closure problem"],
        ["Scales of turbulence", "The energy cascade, Kolmogorov's hypotheses, intermittency"],
        ["Free shear flows", "Jets, wakes and mixing layers, self-similarity, entrainment"],
        ["Wall-bounded flows", "The law of the wall, channel and boundary-layer structure, coherent structures, roughness"],
        ["Reynolds-averaged modelling", "Eddy-viscosity models, Reynolds-stress transport models, where each one fails"],
        ["Scale-resolving simulation", "Large-eddy simulation and subgrid models, hybrid methods, direct numerical simulation, data-driven closures"]
      ]
    } }
  },
  {
    code: "ME-702", program: "phd", level: "advanced", weeks: 12, lessons: 72, projects: 2,
    stack: ["Finite-strain plasticity", "Return-mapping algorithms", "Crystal plasticity", "Phase-field fracture"],
    t: { en: {
      title: "Nonlinear and Computational Solid Mechanics",
      summary: "Formulate and implement the material and structural models behind research-grade finite element codes.",
      prereq: "ME-502 and ME-304.",
      outcome: "Your own implementation of a nonlinear material model in a finite element code, verified with benchmark problems.",
      modules: [
        ["Nonlinear finite element formulation", "Total and updated Lagrangian formulations, linearization, Newton and arc-length methods"],
        ["Plasticity", "Yield surfaces, flow rules, isotropic and kinematic hardening, return-mapping algorithms"],
        ["Finite-strain inelasticity", "Multiplicative decomposition, objective stress rates, viscoplasticity and creep"],
        ["Damage and fracture", "Continuum damage mechanics, cohesive zones, the extended finite element method, phase-field fracture"],
        ["Multiscale mechanics", "Homogenization, representative volume elements, crystal plasticity"],
        ["Dynamics, contact and instability", "Explicit time integration, contact algorithms, buckling and post-buckling"]
      ]
    } }
  },
  {
    code: "ME-703", program: "phd", level: "advanced", weeks: 11, lessons: 66, projects: 2,
    stack: ["Volume-of-fluid and level-set methods", "Lattice Boltzmann method", "Boltzmann transport equation", "Molecular dynamics"],
    t: { en: {
      title: "Multiphase Flow and Micro- and Nanoscale Transport",
      summary: "Model flows with interfaces, particles and phase change, and transport at scales where continuum assumptions break down.",
      prereq: "ME-503 and ME-505.",
      outcome: "A simulation study of one multiphase or microscale problem, validated against published experiments.",
      modules: [
        ["Interfaces and capillarity", "Surface tension, wetting and contact lines, capillary flows, interfacial instabilities"],
        ["Dispersed flows", "Drops, bubbles and particles; drag and lift forces; Euler–Euler and Euler–Lagrange models"],
        ["Interface-resolving methods", "Volume-of-fluid, level-set and front-tracking methods, the lattice Boltzmann method"],
        ["Phase-change flows", "Boiling and condensation at the interface scale, cavitation, sprays and atomization"],
        ["Microfluidics", "Flow at low Reynolds number in channels, electrokinetics, droplet microfluidics, slip and rarefaction"],
        ["Nanoscale energy transport", "Phonons and electrons, the Boltzmann transport equation, thermal boundary resistance, molecular dynamics"]
      ]
    } }
  },
  {
    code: "ME-704", program: "phd", level: "advanced", weeks: 11, lessons: 66, projects: 2,
    stack: ["Gaussian processes", "Physics-informed neural networks", "Adjoint methods", "Topology optimization"],
    t: { en: {
      title: "Scientific Machine Learning, Optimization and Uncertainty",
      summary: "Combine data, physical models and optimization to design and predict under uncertainty.",
      prereq: "ME-501 and programming in Python.",
      outcome: "A surrogate model, an optimized design and an uncertainty analysis for one engineering system, with reproducible code.",
      modules: [
        ["Statistical learning for engineers", "Regression and regularization, Gaussian processes, model selection, validation"],
        ["Reduced-order and surrogate models", "Proper orthogonal decomposition, dynamic mode decomposition, projection-based models"],
        ["Neural networks for physical systems", "Training and generalization, physics-informed networks, neural operators, where they fail"],
        ["Design optimization", "Gradient-based methods, adjoint sensitivities, constraints, multi-objective optimization"],
        ["Topology and shape optimization", "Density and level-set methods, manufacturing constraints, design for additive manufacturing"],
        ["Uncertainty quantification", "Sampling methods, polynomial chaos, Bayesian inference and calibration, reliability analysis"]
      ]
    } }
  },
  {
    code: "ME-705", program: "phd", level: "advanced", weeks: 10, lessons: 50, projects: 2,
    stack: ["Research proposal", "Peer review", "Open data and code", "Thesis by publication"],
    t: { en: {
      title: "Doctoral Research: From Proposal to Thesis",
      summary: "Work through the stages of a doctorate: defining an original contribution, publishing it and defending it.",
      prereq: "ME-509 or an MSc with a research thesis.",
      outcome: "A full doctoral research proposal and a journal-style manuscript, each revised after structured peer review.",
      modules: [
        ["An original contribution", "Mapping a field, identifying open problems, novelty and significance"],
        ["The research proposal", "Aims, methods, risks and alternatives, timeline, resources and funding"],
        ["Rigour and reproducibility", "Experimental and computational rigour, data management, open code, statistics done properly"],
        ["Publishing", "Choosing a journal, writing a paper, responding to reviewers, authorship and research ethics"],
        ["Communicating research", "Conference talks and posters, writing for non-specialists, teaching"],
        ["The thesis and the defence", "Thesis structure, thesis by publication, preparing for the oral examination, careers after the doctorate"]
      ]
    } }
  },
  {
    code: "ME-901", program: "exam", level: "intermediate", weeks: 8, lessons: 64, projects: 0,
    stack: ["Timed problem sets", "Formula sheets", "Error log", "Full-length mock exams"],
    t: { en: {
      title: "Exam Preparation: Engineering Mathematics and Aptitude",
      summary: "Revise the mathematics and reasoning sections common to competitive engineering exams and graduate admission tests.",
      prereq: "First- and second-year university mathematics.",
      outcome: "Timed scores on three full mathematics and aptitude papers, with a personal list of weak topics to revise.",
      modules: [
        ["Linear algebra and calculus", "Matrices and eigenvalues, limits, differentiation and integration, multiple integrals, vector calculus"],
        ["Differential equations and transforms", "First- and higher-order equations, Laplace transforms, partial differential equations in outline"],
        ["Probability and statistics", "Random variables, common distributions, mean and variance, regression, hypothesis tests"],
        ["Numerical methods and complex variables", "Root finding, numerical integration, solving differential equations numerically, analytic functions and residues"],
        ["Quantitative and logical reasoning", "Arithmetic and data interpretation, logical and spatial reasoning, verbal ability"],
        ["Exam technique", "Reading the syllabus and marking scheme, time allocation, negative marking, calculator and reference-handbook practice"]
      ]
    } }
  },
  {
    code: "ME-902", program: "exam", level: "intermediate", weeks: 9, lessons: 72, projects: 0,
    stack: ["Topic-wise question banks", "Previous-paper patterns", "Short-cut methods", "Timed sectional tests"],
    t: { en: {
      title: "Exam Preparation: Mechanics, Materials and Design",
      summary: "Practise the applied mechanics and design questions set in exams such as GATE Mechanical and the FE and PE Mechanical exams.",
      prereq: "ME-103, ME-201, ME-205 and ME-301, or the equivalent university courses.",
      outcome: "Timed sectional tests on every topic and a revision sheet of formulas and standard results written by you.",
      modules: [
        ["Engineering mechanics", "Equilibrium, trusses and frames, friction, kinematics and kinetics, work–energy and impulse–momentum"],
        ["Strength of materials", "Stress and strain, torsion, bending and shear, deflection, columns, pressure vessels, Mohr's circle"],
        ["Theory of machines", "Mechanisms, velocity and acceleration analysis, gears and gear trains, flywheels, governors, balancing"],
        ["Vibrations", "Free and forced vibration, damping, critical speeds, vibration isolation"],
        ["Machine design", "Failure theories, fatigue, bolted and welded joints, shafts, bearings, gears, clutches and brakes"],
        ["Mixed practice and review", "Multi-topic problems, numerical-answer questions, common mistakes, final revision plan"]
      ]
    } }
  },
  {
    code: "ME-903", program: "exam", level: "intermediate", weeks: 9, lessons: 72, projects: 0,
    stack: ["Property tables and charts", "Topic-wise question banks", "Unit checks", "Timed sectional tests"],
    t: { en: {
      title: "Exam Preparation: Thermal and Fluid Sciences",
      summary: "Practise the thermodynamics, fluid mechanics and heat transfer questions that carry the most marks in competitive exams.",
      prereq: "ME-202, ME-203 and ME-302, or the equivalent university courses.",
      outcome: "Timed sectional tests on every topic and a revision sheet of formulas, charts and standard results written by you.",
      modules: [
        ["Thermodynamics", "Properties and processes, the first and second laws, entropy, availability"],
        ["Power and refrigeration cycles", "Rankine, Otto, Diesel and Brayton cycles, vapour-compression refrigeration, psychrometrics"],
        ["Fluid mechanics", "Fluid statics, the Bernoulli equation, momentum analysis, viscous flow in pipes, boundary layers"],
        ["Turbomachinery", "Velocity triangles, Pelton, Francis and Kaplan turbines, centrifugal pumps and compressors"],
        ["Heat transfer", "Conduction and fins, convection correlations, radiation exchange, heat exchanger analysis"],
        ["Mixed practice and review", "Multi-topic problems, using tables and charts quickly, common mistakes, final revision plan"]
      ]
    } }
  },
  {
    code: "ME-904", program: "exam", level: "intermediate", weeks: 9, lessons: 70, projects: 0,
    stack: ["Topic-wise question banks", "Full-length mock exams", "Score analysis", "Interview practice"],
    t: { en: {
      title: "Exam Preparation: Manufacturing, Industrial Engineering and Mock Exams",
      summary: "Cover the production and industrial engineering syllabus, then sit full-length mock exams under real conditions.",
      prereq: "ME-204, or the equivalent university course. Take ME-901 to ME-903 first.",
      outcome: "Five full-length mock exams with score analysis, and a preparation plan for the final weeks before your exam.",
      modules: [
        ["Engineering materials", "Structure and properties, phase diagrams, heat treatment, mechanical testing"],
        ["Casting, forming and joining", "Casting design and defects, rolling, forging, extrusion and sheet-metal calculations, welding processes"],
        ["Machining and metrology", "Mechanics of cutting, tool life and economics, non-traditional machining, limits, fits and measurement"],
        ["Production planning and operations research", "Forecasting, inventory models, scheduling, linear programming, queuing, project networks (PERT and CPM)"],
        ["Full-length mock exams", "Timed papers in the format of your exam, score analysis, revising from your error log"],
        ["Interviews and admissions", "Technical interviews, graduate admission applications, statements of purpose, choosing a programme"]
      ]
    } }
  }
);
