import { ArtificialOrganInfo } from './types';

export const ARTIFICIAL_ORGANS_DATA: ArtificialOrganInfo[] = [
  {
    id: 'artificial-heart',
    name: 'Artificial Heart',
    naturalOrgan: 'Biological Heart',
    status: 'Clinical Standard',
    statusDetail: 'FDA/CE-cleared Total Artificial Hearts (SynCardia, CARMAT Aeson) in active bridge-to-transplant clinical use.',
    imageUrl: '/src/assets/images/device_pacemaker_vad_1796306087885.jpg',
    naturalFunctionReplaced:
      'Replaces the biventricular muscular pumping chambers and four heart valves that drive continuous pulmonary and systemic blood circulation.',
    whyNeeded:
      'Donor hearts are critically scarce worldwide, and thousands of patients with end-stage biventricular heart failure require immediate mechanical circulation while awaiting transplantation or when ineligible for donor organs.',
    howTechnologyWorks:
      'Two biocompatible polymer pumping chambers with four unidirectional valves replace the excised ventricles. Pneumatic pulses or electro-hydraulic actuators compress flexible diaphragms (often lined with bovine pericardium or textured polyurethane to prevent clotting) to eject blood into the aorta and pulmonary artery.',
    currentApplications: [
      'Bridge-to-transplant for acute biventricular failure and severe cardiogenic shock',
      'Portable battery-driven pneumatic backpacks permitting supervised discharge home',
      'Hybrid autoregulating pumps adjusting beat rate based on venous filling pressure',
    ],
    limitations: [
      'Requires transcutaneous driveline cables or external power packs, raising infection risk',
      'Patients require strict lifelong anticoagulation therapy to prevent blood clots (thrombosis)',
      'Mechanical wear, acoustic pump noise, and battery weight limit permanent lifetime use',
    ],
    futureDevelopments: [
      'Fully implantable wireless transcutaneous energy transfer (TET) eliminating skin-piercing cables',
      '3D-bioprinted vascularized cardiac patches and living tissue-engineered heart valves',
      'Soft-robotic silicone actuators mimicking natural helical ventricular twisting motion',
    ],
    comparisonRows: [
      { metric: 'Flow Adaptability', naturalValue: 'Instant neuro-hormonal (4–25 L/min)', artificialValue: 'Sensor-driven (4–9.5 L/min)', naturalScore: 98, artificialScore: 68 },
      { metric: 'Thrombosis Resistance', naturalValue: 'Self-healing living endothelium', artificialValue: 'Requires anticoagulants', naturalScore: 99, artificialScore: 55 },
      { metric: 'Power Autonomy', naturalValue: 'Metabolic ATP (lifetime self-fueling)', artificialValue: 'External Li-ion packs (6–12 hrs)', naturalScore: 100, artificialScore: 42 },
      { metric: 'Durability / Longevity', naturalValue: '80+ years (~3 billion beats)', artificialValue: '2–7 years before servicing', naturalScore: 96, artificialScore: 58 },
    ],
  },
  {
    id: 'artificial-kidney',
    name: 'Artificial Kidney (Bioartificial)',
    naturalOrgan: 'Biological Kidneys',
    status: 'Clinical Trial / Emerging',
    statusDetail: 'Conventional hemodialysis is clinical standard; implantable silicon-nanopore bioartificial kidneys (Kidney Project) are in pre-clinical/early human safety trials.',
    imageUrl: '/src/assets/images/device_dialysis_kidney_1796306088328.jpg',
    naturalFunctionReplaced:
      'Replaces glomerular blood ultrafiltration, tubular solute reabsorption, fluid volume control, and metabolic/endocrine kidney homeostasis.',
    whyNeeded:
      'Over 850 million people worldwide live with kidney disease. Standard in-center hemodialysis is exhausting, expensive, ties patients to clinics 12 hours a week, and replaces only ~10–15% of continuous natural kidney function.',
    howTechnologyWorks:
      'Next-generation Implantable Bioartificial Kidneys (iBAK) combine two stages inside a coffee-cup-sized titanium housing: (1) a silicon nanopore hemofilter powered purely by the patient’s own blood pressure without pumps, followed by (2) a bioreactor housing living renal proximal tubule cells that reabsorb essential water, salt, and glucose while concentrating toxins into urine.',
    currentApplications: [
      'Wearable Artificial Kidney (WAK) prototypes allowing continuous ambulatory filtration',
      'Conventional clinic & home hollow-fiber hemodialysis machines as current standard of care',
      'Silicon-nanopore hemofilter membranes demonstrating clot-free blood flow in animal trials',
    ],
    limitations: [
      'Maintaining viability of living renal tubule cells inside an implantable bioreactor without immune rejection',
      'Preventing protein fouling and fibrin clogging on microscopic nanopore membranes over years',
      'Current conventional dialysis lacks hormonal functions (EPO and Vitamin D activation)',
    ],
    futureDevelopments: [
      'Pump-free, battery-free implantable bioartificial kidneys powered solely by arterial pressure',
      'Patient-derived iPSC stem cell seeding to eliminate immunosuppressant drugs',
      'Microfluidic wearable dialyzers with closed-loop dialysate regeneration sorbents',
    ],
    comparisonRows: [
      { metric: 'Filtration Continuity', naturalValue: 'Continuous 24/7 (180 L/day filtrate)', artificialValue: 'Intermittent dialysis / Continuous iBAK', naturalScore: 100, artificialScore: 62 },
      { metric: 'Active Nutrient Recovery', naturalValue: '>99% selective reabsorption', artificialValue: 'Bioreactor stage emerging', naturalScore: 98, artificialScore: 54 },
      { metric: 'Patient Mobility', naturalValue: 'Complete anatomical freedom', artificialValue: 'Tethered (classic) / Portable (WAK)', naturalScore: 100, artificialScore: 50 },
      { metric: 'Endocrine Regulation', naturalValue: 'Produces EPO, renin, calcitriol', artificialValue: 'Requires hormone supplementation', naturalScore: 96, artificialScore: 30 },
    ],
  },
  {
    id: 'artificial-lungs',
    name: 'Artificial Lungs (ECMO & Bio-Lung)',
    naturalOrgan: 'Biological Lungs',
    status: 'Clinical Standard',
    statusDetail: 'Extracorporeal Membrane Oxygenation (ECMO) is standard hospital ICU care; wearable microfluidic and bioengineered decellularized lungs are experimental.',
    imageUrl: '/src/assets/images/artificial_organs_bioprint_1796306089155.jpg',
    naturalFunctionReplaced:
      'Replaces alveolar-capillary gas exchange—delivering oxygen (O2) into hemoglobin and stripping carbon dioxide (CO2) from venous blood.',
    whyNeeded:
      'When severe acute lung injury, ARDS, pulmonary hypertension, or end-stage COPD prevents lungs from oxygenating blood even with a mechanical ventilator, artificial gas exchangers give lungs time to recover or bridge to transplant.',
    howTechnologyWorks:
      'In ECMO, venous blood is pumped externally through thousands of gas-permeable polymethylpentene (PMP) hollow fibers. Pure oxygen sweeps inside the fibers while blood flows outside: O2 diffuses into hemoglobin and CO2 diffuses out across the ultra-thin membrane before warmed blood returns to the body. Emerging microfluidic artificial lungs mimic capillary branching down to 10–20 µm.',
    currentApplications: [
      'Hospital ICU Veno-Venous (VV) and Veno-Arterial (VA) ECMO for reversible respiratory/cardiac failure',
      'Cardiopulmonary bypass oxygenators during open-heart surgery',
      'Paracorporeal ambulatory lung-assist systems for ICU bridge-to-transplant patients',
    ],
    limitations: [
      'Large external circuits require continuous anticoagulation, carrying bleeding and stroke risks',
      'Synthetic fiber membranes lack natural ~70 m² alveolar branching efficiency and clog over weeks',
      'Not yet miniaturized for long-term outpatient implantable living',
    ],
    futureDevelopments: [
      '3D microfluidic silicone-membrane oxygenators operating safely with room air instead of pure O2 tanks',
      'Bio-engineered lungs seeded with stem cells onto decellularized porcine or donor scaffolds',
      'Wearable thoracic artificial lungs (TAL) driven directly by right ventricular pressure',
    ],
    comparisonRows: [
      { metric: 'Gas Exchange Area', naturalValue: '~70 m² folded alveolar surface', artificialValue: '1.3–2.5 m² hollow-fiber membrane', naturalScore: 99, artificialScore: 52 },
      { metric: 'Diffusion Barrier', naturalValue: '0.2–0.5 µm living membrane', artificialValue: '50–100 µm polymer wall (classic)', naturalScore: 98, artificialScore: 58 },
      { metric: 'Blood Compatibility', naturalValue: 'Zero clotting without drugs', artificialValue: 'Heparin coating + systemic drugs', naturalScore: 99, artificialScore: 48 },
      { metric: 'Wearable Portability', naturalValue: 'Internal thoracic cavity', artificialValue: 'ICU cart (ECMO) / Backpack prototypes', naturalScore: 100, artificialScore: 38 },
    ],
  },
  {
    id: 'artificial-pancreas',
    name: 'Artificial Pancreas (Automated Insulin System)',
    naturalOrgan: 'Endocrine Pancreas (Beta Cells)',
    status: 'Clinical Standard',
    statusDetail: 'Hybrid closed-loop electronic insulin delivery systems are FDA-approved; encapsulated living islet bio-reactors are in clinical trials.',
    naturalFunctionReplaced:
      'Replaces the endocrine beta cells of the Islets of Langerhans that continuously sense blood glucose and secrete precise insulin (and glucagon) doses.',
    whyNeeded:
      'In Type 1 Diabetes, autoimmune destruction of beta cells forces patients to manually calculate meals, fingerstick glucose, and insulin injections daily—risking life-threatening hypoglycemia or long-term vascular complications.',
    howTechnologyWorks:
      'An electronic Artificial Pancreas closes the control loop between three components: (1) a subcutaneous Continuous Glucose Monitor (CGM) sampling interstitial glucose every 1–5 minutes, (2) a predictive control algorithm calculating basal and bolus adjustments, and (3) a wearable insulin pump delivering micro-doses through an infusion cannula. Biologic versions encapsulate living beta cells inside immuno-isolating hydrogel pouches.',
    currentApplications: [
      'Automated Insulin Delivery (AID) hybrid closed-loop systems widely worn by Type 1 Diabetes patients',
      'Dual-hormone (insulin + glucagon) bionic pancreas prototypes preventing severe nighttime lows',
      'Stem-cell-derived pancreatic islet encapsulation pouches in Phase I/II clinical trials',
    ],
    limitations: [
      'Subcutaneous CGM sensors lag behind real capillary blood glucose by 5–15 minutes during rapid meals/exercise',
      'Patients must still replace infusion sets every 2–3 days and manage adhesive sensors',
      'Biologic encapsulated islets face fibrotic foreign-body scarring that blocks oxygen diffusion',
    ],
    futureDevelopments: [
      'Fully automated meal-unannounced AI control algorithms with rapid-acting insulin analogs',
      'CRISPR-edited hypoimmunogenic stem-cell islets requiring zero immunosuppressive medication',
      'Implantable intraperitoneal glucose-insulin closed-loop micro-reservoirs',
    ],
    comparisonRows: [
      { metric: 'Glucose Sensing Speed', naturalValue: 'Instant capillary sensing (<1 s)', artificialValue: 'Interstitial lag (~5–10 min)', naturalScore: 99, artificialScore: 76 },
      { metric: 'Hormonal Precision', naturalValue: 'Insulin + Glucagon + Amylin', artificialValue: 'Primarily Insulin (Dual emerging)', naturalScore: 98, artificialScore: 72 },
      { metric: 'Maintenance Burden', naturalValue: 'Zero user intervention', artificialValue: 'Sensor/pump refills every 3–10 days', naturalScore: 100, artificialScore: 68 },
      { metric: 'Clinical Accessibility', naturalValue: 'Native biology', artificialValue: 'Widely available commercially', naturalScore: 100, artificialScore: 88 },
    ],
  },
  {
    id: 'artificial-skin',
    name: 'Artificial Skin & Bioprinted Grafts',
    naturalOrgan: 'Human Integumentary Skin',
    status: 'Clinical Trial / Emerging',
    statusDetail: 'Acellular dermal matrices (Integra, MatriDerm) are clinical standards for severe burns; 3D-bioprinted vascularized multi-layer skin is in clinical/translational trials.',
    naturalFunctionReplaced:
      'Replaces the protective epidermal barrier (preventing infection and dehydration) and elastic vascularized dermis of human skin.',
    whyNeeded:
      'Patients suffering massive third-degree burns (>40% body surface area) or chronic non-healing diabetic ulcers lack enough healthy donor skin for traditional autografts and face fatal fluid loss and sepsis.',
    howTechnologyWorks:
      'Clinical bilayer substitutes combine a porous biodegradable collagen-glycosaminoglycan sponge (which guides patient fibroblasts and capillaries to regenerate a neo-dermis) beneath a temporary silicone outer sheet that seals moisture. Advanced 3D bioprinters deposit bio-inks loaded with the patient’s own keratinocytes, fibroblasts, and melanocytes layer by layer directly onto wound beds.',
    currentApplications: [
      'Major burn unit reconstruction using acellular collagen-silicone bilayer dermal templates',
      'Autologous spray-on skin cell suspensions accelerating donor-site and burn healing',
      'Bioengineered skin equivalents replacing animal models in pharmaceutical toxicology testing',
    ],
    limitations: [
      'Most clinical substitutes still lack sweat glands, hair follicles, sebaceous glands, and sensory nerve endings',
      'Thick bioprinted grafts struggle to vascularize rapidly enough without pre-built capillary networks',
      'High fabrication cost and multi-week autologous cell expansion lead times',
    ],
    futureDevelopments: [
      'In-situ handheld 3D bioprinters scanning wound topography and printing living skin directly in surgery',
      'Electronic "e-skin" flexible sensor arrays restoring pressure and temperature sensation to prosthetics',
      'Inclusion of sweat glands, hair follicle stem cells, and capillary pre-networks',
    ],
    comparisonRows: [
      { metric: 'Barrier & Hydration', naturalValue: 'Self-renewing stratum corneum', artificialValue: 'Silicone / Bioprinted epidermis', naturalScore: 99, artificialScore: 74 },
      { metric: 'Vascularization', naturalValue: 'Dense dermal capillary plexus', artificialValue: 'Slow host ingrowth (2–3 weeks)', naturalScore: 98, artificialScore: 55 },
      { metric: 'Sensory & Sweat Glands', naturalValue: 'Full tactile, thermal, sweat', artificialValue: 'Generally absent (e-skin experimental)', naturalScore: 100, artificialScore: 34 },
      { metric: 'Clinical Availability', naturalValue: 'Native tissue', artificialValue: 'Bilayer matrices widely used', naturalScore: 100, artificialScore: 80 },
    ],
  },
];
