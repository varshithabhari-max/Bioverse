import { OrganInfo, OrganId } from './types';

export const ORGANS_DATA: Record<OrganId, OrganInfo> = {
  heart: {
    id: 'heart',
    name: 'Heart',
    system: 'Cardiovascular System',
    tagline: 'Four-chambered electromechanical pump driving systemic and pulmonary blood circulation.',
    accentHex: '#F43F5E',
    location:
      'Located slightly left of center in the thoracic cavity (mediastinum), nestled between the left and right lungs and protected anteriorly by the sternum and ribcage.',
    structureSummary:
      'A fist-sized muscular organ enclosed in a protective double-walled sac (pericardium). Its wall consists of three layers: epicardium, thick contractile myocardium, and smooth inner endocardium. A central muscular septum prevents oxygen-rich and oxygen-poor blood from mixing.',
    subStructuresTitle: 'Four Chambers of the Heart',
    subStructures: [
      {
        id: 'ra',
        name: 'Right Atrium',
        role: 'Deoxygenated Inflow Receiver',
        details:
          'Receives oxygen-poor venous blood returning from the upper and lower body via the superior and inferior vena cava, then passes it through the tricuspid valve.',
      },
      {
        id: 'rv',
        name: 'Right Ventricle',
        role: 'Pulmonary Pump',
        details:
          'Pumps deoxygenated blood through the pulmonary valve into the pulmonary artery toward the lungs for gas exchange.',
      },
      {
        id: 'la',
        name: 'Left Atrium',
        role: 'Oxygenated Inflow Receiver',
        details:
          'Receives freshly oxygenated blood returning from the lungs via four pulmonary veins and routes it across the mitral (bicuspid) valve.',
      },
      {
        id: 'lv',
        name: 'Left Ventricle',
        role: 'Systemic High-Pressure Pump',
        details:
          'Features the thickest muscular myocardium (up to 3x thicker than the right ventricle) to propel oxygenated blood through the aortic valve into the aorta and throughout the entire body.',
      },
    ],
    functions: [
      'Generates blood pressure gradients necessary to perfuse every tissue and organ with oxygen and nutrients.',
      'Maintains unidirectional blood flow through four precision one-way mechanical valves (tricuspid, pulmonary, mitral, aortic).',
      'Separates pulmonary (low-pressure, lung) and systemic (high-pressure, body) circulation circuits.',
      'Regulates cardiac output dynamically via intrinsic pacemaker cells (SA node and AV node) and autonomic nerve signals.',
    ],
    processTitle: 'Blood Circulation Process',
    processSteps: [
      {
        step: 1,
        title: 'Systemic Venous Return',
        description:
          'Deoxygenated blood from body tissues enters the Right Atrium via the superior and inferior vena cava.',
      },
      {
        step: 2,
        title: 'Pulmonary Ejection',
        description:
          'Blood flows through the tricuspid valve into the Right Ventricle, which contracts to push blood through the pulmonary artery to the lungs.',
      },
      {
        step: 3,
        title: 'Oxygenation & Left Return',
        description:
          'In the lungs, CO2 is released and O2 binds to hemoglobin. Oxygenated blood returns via pulmonary veins into the Left Atrium.',
      },
      {
        step: 4,
        title: 'Systemic Aortic Distribution',
        description:
          'Blood crosses the mitral valve into the Left Ventricle, which powerfully ejects oxygenated blood through the aorta to the brain, organs, and limbs.',
      },
    ],
    extraOverviewTitle: 'Bio-Electrical Conduction System',
    extraOverviewText:
      'Every heartbeat begins with an electrical impulse from the Sinoatrial (SA) node in the right atrium—the body’s natural biological pacemaker. The signal sweeps across both atria, pauses briefly at the Atrioventricular (AV) node so ventricles can fill, and travels rapidly down the Bundle of His and Purkinje fibers to coordinate synchronized ventricular contraction.',
    commonDiseaseIds: ['heart-attack', 'arrhythmia', 'coronary-artery-disease'],
    deviceIds: ['pacemaker', 'artificial-heart', 'vad'],
    metrics: [
      { label: 'Resting Heart Rate', value: '60–100', unit: 'BPM', note: 'SA node intrinsic pace' },
      { label: 'Stroke Volume', value: '70', unit: 'mL/beat', note: 'Average adult left ventricle' },
      { label: 'Cardiac Output', value: '5.0–5.5', unit: 'L/min', note: 'At rest (~7,200 L/day)' },
      { label: 'Systemic Pressure', value: '120/80', unit: 'mmHg', note: 'Systolic / Diastolic nominal' },
    ],
  },
  brain: {
    id: 'brain',
    name: 'Brain',
    system: 'Central Nervous System',
    tagline: 'Electrochemical control center processing sensory input, cognition, and motor coordination.',
    accentHex: '#8B5CF6',
    location:
      'Enclosed within the rigid cranial cavity of the skull, suspended in protective cerebrospinal fluid (CSF) and wrapped in three meningeal membranes.',
    structureSummary:
      'Composed of roughly 86 billion interconnected neurons and supportive glial cells. The outer folded cerebral cortex (gray matter) maximizes surface area via gyri (ridges) and sulci (grooves), overlying myelinated white matter tracts that transmit high-speed electrical signals.',
    subStructuresTitle: 'Major Brain Regions & Cortical Lobes',
    subStructures: [
      {
        id: 'cerebrum',
        name: 'Cerebrum',
        role: 'Cognition, Sensory & Voluntary Control',
        details:
          'Largest brain division split into left and right hemispheres linked by the corpus callosum. Houses the Frontal (reasoning, motor), Parietal (touch, spatial), Temporal (hearing, memory), and Occipital (vision) lobes.',
      },
      {
        id: 'cerebellum',
        name: 'Cerebellum',
        role: 'Balance, Posture & Fine Motor Tuning',
        details:
          'Tucked beneath the occipital lobes at the back of the skull. Integrates sensory feedback from muscles and the inner ear to coordinate smooth, precise movement and posture.',
      },
      {
        id: 'brainstem',
        name: 'Brainstem',
        role: 'Vital Autonomic Relay',
        details:
          'Comprises the midbrain, pons, and medulla oblongata. Connects the brain to the spinal cord and automatically regulates breathing rhythm, heart rate, blood pressure, and swallowing.',
      },
      {
        id: 'thalamus-limbic',
        name: 'Diencephalon & Basal Ganglia',
        role: 'Sensory Gatekeeping & Motor Initiation',
        details:
          'Includes the thalamus (sensory relay station), hypothalamus (homeostasis, temperature, endocrine control), and basal ganglia (movement initiation and inhibition).',
      },
    ],
    functions: [
      'Integrates multimodal sensory data (vision, audition, somatosensation, balance) into coherent perception.',
      'Executes voluntary motor commands via descending corticospinal pathways.',
      'Governs executive reasoning, language, memory consolidation, and emotional regulation.',
      'Maintains involuntary autonomic homeostasis (respiration, heart rate, thermoregulation) 24/7.',
    ],
    processTitle: 'Neural Signal & Reflex Integration',
    processSteps: [
      {
        step: 1,
        title: 'Sensory Transduction',
        description:
          'Peripheral receptors convert physical stimuli (light, pressure, sound) into graded action potentials.',
      },
      {
        step: 2,
        title: 'Thalamic Filtering & Cortical Routing',
        description:
          'Signals travel via the spinal cord and brainstem to the thalamus, which routes them to specialized cerebral cortex regions.',
      },
      {
        step: 3,
        title: 'Synaptic Processing',
        description:
          'Neurons communicate across microscopic synapses using neurotransmitters (dopamine, glutamate, GABA, acetylcholine).',
      },
      {
        step: 4,
        title: 'Motor Execution & Feedback',
        description:
          'Motor cortex outputs pass through the basal ganglia and cerebellum for error-correction before activating skeletal muscles.',
      },
    ],
    extraOverviewTitle: 'Nervous System Overview (CNS & PNS)',
    extraOverviewText:
      'The nervous system operates in two coupled tiers: the Central Nervous System (brain and spinal cord) performs computation and integration, while the Peripheral Nervous System (cranial and spinal nerves) carries sensory afferent inputs inward and motor/autonomic efferent commands outward at speeds up to 120 m/s along myelinated axons.',
    commonDiseaseIds: ['alzheimers', 'epilepsy', 'parkinsons'],
    deviceIds: ['dbs', 'bci'],
    metrics: [
      { label: 'Neuron Count', value: '~86', unit: 'Billion', note: 'Plus ~85B glial support cells' },
      { label: 'Energy Demand', value: '20', unit: '% O2/Glucose', note: 'Despite being ~2% body mass' },
      { label: 'Signal Velocity', value: 'up to 120', unit: 'm/s', note: 'Myelinated alpha motor axons' },
      { label: 'Blood Perfusion', value: '750', unit: 'mL/min', note: 'Continuous cerebral flow' },
    ],
  },
  lungs: {
    id: 'lungs',
    name: 'Lungs',
    system: 'Respiratory System',
    tagline: 'Spongy, elastic gas-exchange organs transferring atmospheric O2 into blood and clearing CO2.',
    accentHex: '#06B6D4',
    location:
      'Paired organs occupying the left and right pleural cavities of the chest, resting directly above the muscular dome-shaped diaphragm and shielded by the ribcage.',
    structureSummary:
      'The right lung has three lobes (superior, middle, inferior) while the left lung has two lobes plus a cardiac notch to accommodate the heart. Air enters through a branching airway tree terminating in ~300–480 million microscopic air sacs (alveoli) surrounded by dense pulmonary capillary beds.',
    subStructuresTitle: 'Respiratory Airway & Exchange Architecture',
    subStructures: [
      {
        id: 'trachea',
        name: 'Trachea (Windpipe)',
        role: 'Reinforced Air Conduit',
        details:
          'A flexible tube reinforced by 16–20 C-shaped hyaline cartilage rings that prevent airway collapse during inhalation pressure drops, lined with mucus-clearing cilia.',
      },
      {
        id: 'bronchi',
        name: 'Bronchi & Bronchioles',
        role: 'Branching Air Distribution',
        details:
          'The trachea splits at the carina into left and right primary bronchi, branching ~23 generations into smooth-muscle bronchioles that regulate airflow resistance.',
      },
      {
        id: 'alveoli',
        name: 'Alveoli & Capillary Membrane',
        role: 'Microscopic Gas-Exchange Interface',
        details:
          'Thin-walled sacs (~0.2–0.5 µm diffusion barrier) coated in pulmonary surfactant to lower surface tension, providing ~70 m² of combined gas-exchange surface area.',
      },
      {
        id: 'diaphragm',
        name: 'Diaphragm & Pleural Membrane',
        role: 'Negative-Pressure Pump',
        details:
          'Skeletal muscle sheet below the lungs. Contracting and flattening expands thoracic volume, dropping intrapulmonary pressure below atmospheric pressure to draw air in.',
      },
    ],
    functions: [
      'Delivers atmospheric oxygen (O2) across the alveolar-capillary membrane into red blood cell hemoglobin.',
      'Eliminates metabolic carbon dioxide (CO2) to maintain arterial blood acid-base balance (pH 7.35–7.45).',
      'Filters, warms, and humidifies inspired air while trapping particulates in the mucociliary escalator.',
      'Provides controlled expiratory airflow across the larynx for vocalization.',
    ],
    processTitle: 'Breathing & Gas Exchange Cycle',
    processSteps: [
      {
        step: 1,
        title: 'Inhalation (Active Expansion)',
        description:
          'The diaphragm contracts downward and external intercostal muscles lift the ribs, increasing thoracic volume and drawing air through the trachea.',
      },
      {
        step: 2,
        title: 'Alveolar Oxygen Diffusion',
        description:
          'High partial pressure of O2 in alveoli (~104 mmHg) drives oxygen passively across the thin alveolar wall into oxygen-depleted capillary blood (~40 mmHg).',
      },
      {
        step: 3,
        title: 'Carbon Dioxide Clearance',
        description:
          'Simultaneously, CO2 at higher venous partial pressure (~45 mmHg) diffuses out of blood plasma into the alveoli (~40 mmHg).',
      },
      {
        step: 4,
        title: 'Exhalation (Elastic Recoil)',
        description:
          'The diaphragm relaxes upward and elastic lung tissue recoils, compressing alveoli to expel CO2-rich air back through the bronchi and trachea.',
      },
    ],
    extraOverviewTitle: 'Physics of Gas Exchange (Fick’s Law)',
    extraOverviewText:
      'Gas exchange in the lungs operates purely by passive diffusion governed by Fick’s Law: diffusion rate increases with larger alveolar surface area (~70 m²), steeper partial pressure gradients, and thinner membrane thickness (<0.5 µm). Diseases like pneumonia or emphysema directly impair these physical variables.',
    commonDiseaseIds: ['asthma', 'pneumonia', 'copd'],
    deviceIds: ['ventilator', 'oxygen-concentrator', 'artificial-heart'],
    metrics: [
      { label: 'Respiratory Rate', value: '12–20', unit: 'breaths/min', note: 'Normal resting adult' },
      { label: 'Tidal Volume', value: '500', unit: 'mL/breath', note: 'Quiet breathing volume' },
      { label: 'Alveolar Surface', value: '~70', unit: 'm²', note: 'Combined diffusion area' },
      { label: 'Total Lung Capacity', value: '5.8–6.0', unit: 'L', note: 'Maximum adult capacity' },
    ],
  },
  kidneys: {
    id: 'kidneys',
    name: 'Kidneys',
    system: 'Renal / Urinary System',
    tagline: 'Precision biochemical filtration organs regulating blood chemistry, fluid volume, and waste clearance.',
    accentHex: '#14B8A6',
    location:
      'Two bean-shaped organs situated retroperitoneally against the posterior abdominal wall on either side of the spine (T12–L3), with the right kidney slightly lower beneath the liver.',
    structureSummary:
      'Each kidney (~11 cm long) features an outer granular renal cortex, an inner striated renal medulla composed of renal pyramids, and a funnel-shaped renal pelvis that drains urine into the ureter. Each kidney houses approximately 1 million microscopic filtration units called nephrons.',
    subStructuresTitle: 'Nephron & Renal Filtration Anatomy',
    subStructures: [
      {
        id: 'glomerulus',
        name: 'Glomerulus & Bowman’s Capsule',
        role: 'High-Pressure Ultrafiltration Unit',
        details:
          'A tangled tuft of fenestrated capillaries enclosed by Bowman’s capsule. Hydrostatic blood pressure forces water, ions, glucose, and urea across a size-selective barrier while retaining blood cells and large proteins.',
      },
      {
        id: 'pct',
        name: 'Proximal Convoluted Tubule (PCT)',
        role: 'Bulk Nutrient Reabsorption',
        details:
          'Reabsorbs ~65% of filtered water and sodium, plus nearly 100% of glucose and amino acids back into surrounding peritubular capillaries.',
      },
      {
        id: 'loop-henle',
        name: 'Loop of Henle',
        role: 'Osmotic Concentration Multiplier',
        details:
          'Dips deep into the hypertonic renal medulla to establish an osmotic gradient, allowing the body to conserve water and concentrate urine.',
      },
      {
        id: 'dct-collecting',
        name: 'Distal Tubule & Collecting Duct',
        role: 'Hormonal Fine-Tuning & Drainage',
        details:
          'Adjusts final potassium, hydrogen ion (pH), and water reabsorption under aldosterone and ADH hormone control before channeling urine into the renal pelvis and ureter.',
      },
    ],
    functions: [
      'Filters metabolic nitrogenous wastes (urea, creatinine, uric acid) and drug metabolites from blood plasma.',
      'Maintains extracellular fluid volume, electrolyte balance (Na+, K+, Ca2+), and systemic blood pressure (renin-angiotensin system).',
      'Regulates blood pH by excreting excess H+ ions and conserving bicarbonate (HCO3-).',
      'Produces erythropoietin (EPO) to stimulate red blood cell synthesis in bone marrow and activates Vitamin D.',
    ],
    processTitle: 'Blood Filtration & Urine Formation',
    processSteps: [
      {
        step: 1,
        title: 'Glomerular Filtration',
        description:
          'Renal arteries deliver ~20% of cardiac output into nephrons; pressure forces ~180 L/day of cell-free filtrate into Bowman’s capsule.',
      },
      {
        step: 2,
        title: 'Tubular Reabsorption',
        description:
          'Over 99% of filtered water, glucose, and essential electrolytes are actively reclaimed into peritubular capillaries.',
      },
      {
        step: 3,
        title: 'Tubular Secretion',
        description:
          'Remaining metabolic wastes, excess potassium, and hydrogen ions are actively transported from capillaries into the renal tubule.',
      },
      {
        step: 4,
        title: 'Excretion & Drainage',
        description:
          'Concentrated urine (~1.5 L/day) exits the collecting ducts into the renal pelvis, flows down the ureters, and is stored in the bladder.',
      },
    ],
    extraOverviewTitle: 'Engineering Perspective: Counter-Current Filtration',
    extraOverviewText:
      'From a bioengineering standpoint, the kidney outperforms man-made hemodialyzers by orders of magnitude: whereas conventional dialysis uses passive diffusion alone across synthetic membranes intermittently, living nephrons pair high-pressure ultrafiltration with active biological solute recovery continuously in a 150-gram footprint.',
    commonDiseaseIds: ['kidney-stones', 'ckd', 'kidney-failure'],
    deviceIds: ['dialysis', 'artificial-kidney'],
    metrics: [
      { label: 'Nephrons per Kidney', value: '~1.0', unit: 'Million', note: 'Microscopic filter units' },
      { label: 'Glomerular Rate (GFR)', value: '90–120', unit: 'mL/min', note: '~180 L filtrate daily' },
      { label: 'Urine Output', value: '1.2–1.8', unit: 'L/day', note: '>99% filtrate reabsorbed' },
      { label: 'Renal Blood Share', value: '20–25', unit: '% Cardiac Output', note: '~1.1 L/min perfusion' },
    ],
  },
};

export const ORGAN_LIST: OrganInfo[] = [
  ORGANS_DATA.heart,
  ORGANS_DATA.brain,
  ORGANS_DATA.lungs,
  ORGANS_DATA.kidneys,
];
