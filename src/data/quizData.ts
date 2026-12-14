import { QuizQuestion } from './types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'Organ Systems',
    question: 'Which heart chamber has the thickest muscular myocardium to pump oxygenated blood into the systemic aorta?',
    options: ['Right Atrium', 'Right Ventricle', 'Left Atrium', 'Left Ventricle'],
    correctIndex: 3,
    explanation:
      'The Left Ventricle must generate high pressure (~120 mmHg) to propel oxygenated blood through the aorta to the entire body, making its wall roughly three times thicker than the Right Ventricle.',
  },
  {
    id: 2,
    category: 'Organ Functions',
    question: 'Where does the natural electrical impulse that initiates each normal heartbeat originate?',
    options: ['Purkinje Fibers', 'Atrioventricular (AV) Node', 'Sinoatrial (SA) Node', 'Mitral Valve'],
    correctIndex: 2,
    explanation:
      'The Sinoatrial (SA) node in the upper right atrium acts as the heart’s biological pacemaker, generating spontaneous electrical impulses at 60–100 BPM at rest.',
  },
  {
    id: 3,
    category: 'Organ Systems',
    question: 'Which division of the brain is primarily responsible for coordinating balance, posture, and smooth fine motor movements?',
    options: ['Cerebellum', 'Medulla Oblongata', 'Occipital Lobe', 'Corpus Callosum'],
    correctIndex: 0,
    explanation:
      'The cerebellum integrates proprioceptive sensory feedback from muscles and the inner ear to fine-tune balance, posture, and precise motor execution.',
  },
  {
    id: 4,
    category: 'Organ Functions',
    question: 'What physical law governs passive oxygen and carbon dioxide diffusion across the thin alveolar-capillary membrane in the lungs?',
    options: ['Ohm’s Law', 'Fick’s Law of Diffusion', 'Hooke’s Law', 'Bernoulli’s Principle'],
    correctIndex: 1,
    explanation:
      'Fick’s Law states that gas diffusion rate increases with surface area (~70 m²) and partial pressure difference, and decreases with membrane thickness (<0.5 µm).',
  },
  {
    id: 5,
    category: 'Organ Systems',
    question: 'Approximately how many microscopic filtration units (nephrons) does each healthy adult human kidney contain?',
    options: ['10,000', '100,000', '1,000,000', '50,000,000'],
    correctIndex: 2,
    explanation:
      'Each kidney contains roughly 1 million nephrons—each consisting of a glomerulus, Bowman’s capsule, and renal tubule—filtering ~180 liters of plasma filtrate daily.',
  },
  {
    id: 6,
    category: 'Organ Functions',
    question: 'During quiet inhalation, what happens to the diaphragm muscle and intrapulmonary pressure?',
    options: [
      'Diaphragm relaxes upward; lung pressure rises above atmospheric pressure',
      'Diaphragm contracts downward; lung pressure drops below atmospheric pressure',
      'Diaphragm contracts upward; alveoli collapse',
      'Diaphragm stays static while bronchioles constrict',
    ],
    correctIndex: 1,
    explanation:
      'Contraction flattens the dome-shaped diaphragm downward, expanding thoracic volume and creating negative intrapulmonary pressure that draws air into the lungs.',
  },
  {
    id: 7,
    category: 'Organ Functions',
    question: 'In a nephron, which structure acts as the high-pressure ultrafiltration capillary tuft that retains blood cells and large proteins?',
    options: ['Loop of Henle', 'Collecting Duct', 'Glomerulus', 'Ureter'],
    correctIndex: 2,
    explanation:
      'Hydrostatic blood pressure inside the fenestrated glomerular capillaries filters water, ions, and urea into Bowman’s capsule while keeping red blood cells and large albumin proteins in the blood.',
  },
  {
    id: 8,
    category: 'Organ Systems',
    question: 'Which part of the brainstem automatically regulates vital involuntary functions such as breathing rhythm and heart rate?',
    options: ['Prefrontal Cortex', 'Brainstem (Medulla & Pons)', 'Parietal Lobe', 'Hippocampus'],
    correctIndex: 1,
    explanation:
      'The brainstem—specifically the medulla oblongata and pons—controls autonomic life-sustaining reflexes including respiration, heart rate, and blood vessel tone.',
  },
  {
    id: 9,
    category: 'Diseases',
    question: 'What directly triggers a Heart Attack (Myocardial Infarction)?',
    options: [
      'Excess surfactant inside lung alveoli',
      'Blockage of a coronary artery depriving heart muscle of oxygenated blood',
      'Mineral crystals obstructing the renal ureter',
      'Autoimmune destruction of pancreatic beta cells',
    ],
    correctIndex: 1,
    explanation:
      'When plaque ruptures inside a coronary artery and forms a blood clot, downstream cardiac muscle cells are starved of oxygen and begin to sustain ischemic damage.',
  },
  {
    id: 10,
    category: 'Diseases',
    question: 'Parkinson’s disease motor symptoms (tremor, rigidity, bradykinesia) are primarily linked to the loss of neurons producing which neurotransmitter?',
    options: ['Dopamine', 'Insulin', 'Erythropoietin', 'Surfactant'],
    correctIndex: 0,
    explanation:
      'Degeneration of dopamine-producing neurons in the substantia nigra disrupts basal ganglia motor control circuits, producing resting tremors and slowed movement.',
  },
  {
    id: 11,
    category: 'Diseases',
    question: 'How does Pneumonia impair blood oxygen saturation (SpO2) inside the lungs?',
    options: [
      'It thickens the myocardium wall',
      'Inflammatory fluid fills the alveoli, thickening the gas diffusion barrier',
      'It speeds up SA node firing beyond 180 BPM',
      'It dissolves hyaline cartilage rings in the trachea',
    ],
    correctIndex: 1,
    explanation:
      'Fluid and immune cells accumulating inside alveoli increase diffusion distance and block air entry, preventing oxygen from reaching pulmonary capillary blood.',
  },
  {
    id: 12,
    category: 'Diseases',
    question: 'Why does End-Stage Renal Disease (Kidney Failure) pose an immediate threat to cardiac rhythm?',
    options: [
      'It stops diaphragm contraction',
      'Failing nephrons allow potassium and metabolic wastes to build up in the blood',
      'It causes excessive cerebrospinal fluid production',
      'It increases red blood cell production tenfold',
    ],
    correctIndex: 1,
    explanation:
      'Healthy kidneys excrete excess potassium and nitrogenous wastes. In kidney failure, hyperkalemia disrupts cardiac membrane potentials and can trigger dangerous arrhythmias.',
  },
  {
    id: 13,
    category: 'Diseases',
    question: 'Which lung condition combines chronic airway inflammation with progressive destruction of elastic alveolar walls (emphysema)?',
    options: ['Epilepsy', 'COPD', 'Kidney Stones', 'Arrhythmia'],
    correctIndex: 1,
    explanation:
      'Chronic Obstructive Pulmonary Disease (COPD) destroys alveolar elasticity and narrows bronchioles, trapping stale air and shrinking total gas-exchange area.',
  },
  {
    id: 14,
    category: 'Biomedical Devices',
    question: 'How does a modern demand Cardiac Pacemaker avoid interfering with normal healthy heartbeats?',
    options: [
      'It only turns on during sleep',
      'Its electrode leads continuously sense intrinsic electrical beats and pace only if a beat is missed',
      'It mechanically compresses the outside of the ribcage',
      'It replaces both natural ventricles completely',
    ],
    correctIndex: 1,
    explanation:
      'Demand pacemakers monitor intrinsic atrial/ventricular electrical activity and deliver a micro-ampere pacing pulse only when the heart’s natural rate drops below threshold.',
  },
  {
    id: 15,
    category: 'Biomedical Devices',
    question: 'What physical mechanism enables a Hemodialysis Machine to clear urea from blood without losing red blood cells?',
    options: [
      'Centrifugal spinning at 10,000 RPM',
      'Counter-current diffusion across semi-permeable hollow-fiber membranes with size-selective pores',
      'High-frequency ultrasound shattering urea molecules',
      'Magnetic levitation of hemoglobin',
    ],
    correctIndex: 1,
    explanation:
      'Tiny molecules like urea and creatinine diffuse across semi-permeable polysulfone hollow-fiber pores into dialysate, while blood cells and albumin are too large to cross.',
  },
  {
    id: 16,
    category: 'Biomedical Devices',
    question: 'What is the purpose of PEEP (Positive End-Expiratory Pressure) on a clinical Mechanical Ventilator?',
    options: [
      'To cool the patient’s bloodstream',
      'To keep fragile alveoli gently inflated at the end of exhalation so they do not collapse',
      'To stimulate the auditory nerve in the cochlea',
      'To measure surface EMG signals from forearm muscles',
    ],
    correctIndex: 1,
    explanation:
      'PEEP maintains baseline positive airway pressure after exhalation, preventing alveolar collapse (atelectasis) and improving oxygen transfer in injured lungs.',
  },
  {
    id: 17,
    category: 'Biomedical Devices',
    question: 'Where does a Cochlear Implant deliver its electrical pulses to restore hearing perception?',
    options: [
      'To the eardrum (tympanic membrane)',
      'Directly to auditory nerve fibers along the tonotopic spiral of the cochlea',
      'To the cerebellum motor cortex',
      'To the vocal cords in the larynx',
    ],
    correctIndex: 1,
    explanation:
      'A cochlear implant bypasses damaged inner-ear hair cells and uses an electrode array threaded inside the cochlea to stimulate auditory nerve fibers directly by frequency zone.',
  },
  {
    id: 18,
    category: 'Biomedical Devices',
    question: 'What biological signals do Myoelectric Prosthetic Limbs detect to infer the user’s intended hand or joint movement?',
    options: [
      'Blood oxygen partial pressure',
      'Surface electromyography (sEMG) biopotentials from contracting residual muscles',
      'Core body temperature fluctuations',
      'Cerebrospinal fluid pressure waves',
    ],
    correctIndex: 1,
    explanation:
      'Surface EMG sensors embedded in the prosthetic socket detect microvolt electrical impulses generated when residual muscles contract, translating patterns into motor actuation.',
  },
  {
    id: 19,
    category: 'Biomedical Devices',
    question: 'Deep Brain Stimulation (DBS) helps calm Parkinson’s tremors primarily by delivering calibrated high-frequency pulses to which brain region?',
    options: [
      'Deep basal ganglia nuclei (e.g., subthalamic nucleus)',
      'Outer occipital visual cortex',
      'Renal medulla',
      'Tracheal cartilage rings',
    ],
    correctIndex: 0,
    explanation:
      'Stereotactically placed DBS leads modulate abnormal neural oscillations in deep subcortical motor structures such as the subthalamic nucleus or globus pallidus.',
  },
  {
    id: 20,
    category: 'Artificial Organs',
    question: 'Which artificial organ technology is ALREADY a widely used clinical standard for Type 1 Diabetes management?',
    options: [
      'Implantable silicon-nanopore bioartificial kidney',
      'Closed-loop electronic Artificial Pancreas (CGM + algorithm + insulin pump)',
      '3D-bioprinted vascularized donor lungs',
      'Wireless implantable Total Artificial Heart with zero anticoagulation',
    ],
    correctIndex: 1,
    explanation:
      'Hybrid closed-loop Automated Insulin Delivery systems (electronic artificial pancreas) pairing a Continuous Glucose Monitor with a smart insulin pump are FDA-approved clinical care.',
  },
  {
    id: 21,
    category: 'Artificial Organs',
    question: 'How does the experimental Implantable Bioartificial Kidney (iBAK) aim to replace both filtration and reabsorption without bulky external pumps?',
    options: [
      'By pairing a blood-pressure-driven silicon nanopore hemofilter with a living renal tubule cell bioreactor',
      'By injecting zeolite crystals directly into the bloodstream',
      'By using high-voltage shockwaves inside the bladder',
      'By freezing plasma before reinfusion',
    ],
    correctIndex: 0,
    explanation:
      'The iBAK uses arterial blood pressure across precision silicon nanopore membranes for ultrafiltration, then routes filtrate through living proximal tubule cells to reclaim essential water and nutrients.',
  },
  {
    id: 22,
    category: 'Artificial Organs',
    question: 'What key biological capability do most current clinical Artificial Skin bilayer matrices still lack compared to native human skin?',
    options: [
      'Moisture retention during early burn healing',
      'Regenerated sweat glands, hair follicles, and sensory nerve endings',
      'Collagen scaffold support for fibroblast migration',
      'Temporary protection against bacterial entry',
    ],
    correctIndex: 1,
    explanation:
      'While bilayer collagen-silicone templates successfully guide neo-dermis regeneration and protect burn wounds, restoring complex appendages like sweat glands, hair follicles, and tactile nerves remains an active research frontier.',
  },
];

export interface OrganIdQuizQuestion {
  id: number;
  systemLabel: string;
  clue: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const ORGAN_ID_QUIZ_QUESTIONS: OrganIdQuizQuestion[] = [
  {
    id: 101,
    systemLabel: 'Nervous System',
    clue: 'Which structure runs inside the vertebral canal from the skull base to L1–L2 and executes rapid protective reflex arcs?',
    options: ['Cerebellum', 'Spinal Cord', 'Vagus Nerve', 'Pituitary Gland'],
    correctIndex: 1,
    explanation:
      'The spinal cord carries ascending sensory tracts and descending motor commands inside the vertebral column while executing instant spinal reflexes.',
  },
  {
    id: 102,
    systemLabel: 'Respiratory System',
    clue: 'Which C-shaped cartilage-ringed airway tube stays permanently open in the neck and upper chest ahead of the esophagus?',
    options: ['Pharynx', 'Larynx', 'Trachea', 'Diaphragm'],
    correctIndex: 2,
    explanation:
      'The trachea (windpipe) is reinforced by 16–20 C-shaped hyaline cartilage rings so negative inhalation pressure cannot collapse the airway.',
  },
  {
    id: 103,
    systemLabel: 'Respiratory System',
    clue: 'Which dome-shaped skeletal muscle separates the chest and abdomen and flattens downward like a piston during inhalation?',
    options: ['Pectorals', 'Diaphragm', 'Intercostals', 'Abdominal Muscles'],
    correctIndex: 1,
    explanation:
      'Phrenic nerve impulses contract the dome-shaped diaphragm downward, expanding thoracic volume and drawing fresh air into the lungs.',
  },
  {
    id: 104,
    systemLabel: 'Cardiovascular System',
    clue: 'Which thick-walled elastic artery arches over the pulmonary trunk to distribute oxygenated blood from the left ventricle to the body?',
    options: ['Superior Vena Cava', 'Pulmonary Vein', 'Aorta', 'Renal Artery'],
    correctIndex: 2,
    explanation:
      'The aorta is the body’s largest systemic artery; its elastic walls smooth out systolic pressure surges via the Windkessel effect.',
  },
  {
    id: 105,
    systemLabel: 'Digestive System',
    clue: 'Which upper-right abdominal organ produces bile, detoxifies portal blood, and synthesizes plasma clotting proteins?',
    options: ['Pancreas', 'Spleen', 'Liver', 'Gallbladder'],
    correctIndex: 2,
    explanation:
      'The liver is the body’s primary metabolic factory—producing bile (stored in the gallbladder), filtering toxins, and regulating blood glucose.',
  },
  {
    id: 106,
    systemLabel: 'Digestive System',
    clue: 'Where does ~90% of nutrient absorption take place across millions of microscopic finger-like villi and microvilli?',
    options: ['Stomach', 'Esophagus', 'Small Intestine', 'Large Intestine'],
    correctIndex: 2,
    explanation:
      'The small intestine (duodenum, jejunum, ileum) expands surface area to ~250 m² using circular folds, villi, and microvilli for nutrient uptake.',
  },
  {
    id: 107,
    systemLabel: 'Urinary System',
    clue: 'Which thin muscular tubes use rhythmic peristalsis to propel urine from the kidneys down into the urinary bladder?',
    options: ['Ureters', 'Urethra', 'Renal Veins', 'Nephron Loops'],
    correctIndex: 0,
    explanation:
      'Paired ureters contract rhythmically to transport urine against gravity if needed from each renal pelvis into the pelvic urinary bladder.',
  },
  {
    id: 108,
    systemLabel: 'Endocrine System',
    clue: 'Which butterfly-shaped gland wraps around the front of the neck trachea and secretes T3 and T4 to set cellular metabolic rate?',
    options: ['Pituitary Gland', 'Thyroid Gland', 'Adrenal Gland', 'Thymus'],
    correctIndex: 1,
    explanation:
      'The thyroid gland uses dietary iodine to synthesize thyroxine (T4) and triiodothyronine (T3), regulating energy consumption across almost every tissue.',
  },
  {
    id: 109,
    systemLabel: 'Endocrine System',
    clue: 'Which tiny pea-sized gland tucked inside the sella turcica at the brain base acts as the "master endocrine controller"?',
    options: ['Pineal Gland', 'Pituitary Gland', 'Pancreatic Islets', 'Parathyroid Glands'],
    correctIndex: 1,
    explanation:
      'The pituitary gland translates hypothalamic neural signals into hormones controlling the thyroid, adrenals, growth, water balance, and gonads.',
  },
  {
    id: 110,
    systemLabel: 'Reproductive System',
    clue: 'In female anatomy, which paired muscular tubes sweep up newly ovulated eggs and serve as the typical site of fertilization?',
    options: ['Uterus', 'Ovaries', 'Fallopian Tubes', 'Cervix'],
    correctIndex: 2,
    explanation:
      'Finger-like fimbriae on the fallopian tubes guide the oocyte inward, while ciliated lining transports the fertilized zygote to the uterus.',
  },
  {
    id: 111,
    systemLabel: 'Reproductive System',
    clue: 'In male anatomy, which walnut-sized gland below the bladder secretes alkaline prostatic fluid that nourishes and activates sperm?',
    options: ['Epididymis', 'Prostate Gland', 'Seminal Vesicles', 'Testes'],
    correctIndex: 1,
    explanation:
      'The prostate encircles the upper male urethra below the bladder neck and contributes ~25–30% of semen volume to protect sperm.',
  },
  {
    id: 112,
    systemLabel: 'Skeletal System',
    clue: 'Which is the longest, heaviest, and strongest bone in the human body, spanning from the hip acetabulum to the knee?',
    options: ['Humerus', 'Tibia', 'Femur', 'Sternum'],
    correctIndex: 2,
    explanation:
      'The femur supports full upper-body weight during standing and running and houses major marrow reserves; titanium hip stems anchor inside it.',
  },
  {
    id: 113,
    systemLabel: 'Muscular System',
    clue: 'Which four-headed anterior thigh muscle group contracts to extend the knee joint when standing up, climbing, or kicking?',
    options: ['Hamstrings', 'Quadriceps', 'Gluteal Muscles', 'Calf Muscles'],
    correctIndex: 1,
    explanation:
      'The quadriceps femoris pulls across the kneecap (patella) via the patellar tendon to powerfully straighten the knee joint.',
  },
  {
    id: 114,
    systemLabel: 'Muscular System',
    clue: 'Which pair of antagonist upper-arm muscles work opposite each other—one flexing the elbow (anterior) and one extending it (posterior)?',
    options: [
      'Deltoids and Trapezius',
      'Biceps and Triceps',
      'Pectorals and Latissimus Dorsi',
      'Quadriceps and Calves',
    ],
    correctIndex: 1,
    explanation:
      'Biceps brachii flexes the elbow while triceps brachii on the posterior humerus extends it; myoelectric prosthetics often read sEMG from this pair.',
  },
  {
    id: 115,
    systemLabel: 'Integumentary System',
    clue: 'Which microscopic skin structures secrete watery fluid onto the epidermis to cool the body via evaporative heat loss?',
    options: ['Sebaceous Glands', 'Sweat Glands', 'Hair Follicles', 'Melanocytes'],
    correctIndex: 1,
    explanation:
      'Eccrine sweat glands release water and electrolytes onto the skin surface, absorbing latent heat as sweat evaporates.',
  },
];

export interface ThreeDChallengeTarget {
  id: string;
  organId: string;
  organName: string;
  system: Exclude<import('./types').SystemId, 'all'>;
  sexSpecific?: 'female' | 'male';
  clue: string;
  hint: string;
  explanation: string;
}

export const THREED_CHALLENGE_TARGETS: ThreeDChallengeTarget[] = [
  {
    id: 'c-heart',
    organId: 'heart',
    organName: 'Heart',
    system: 'cardiovascular',
    clue: 'Locate the four-chambered muscular pump positioned slightly left of center in the chest between both lungs.',
    hint: 'Check the Cardiovascular System in the central thorax.',
    explanation: 'The heart sits in the mediastinum slightly left of the midline behind the sternum and pumps blood through pulmonary and systemic circuits.',
  },
  {
    id: 'c-brain',
    organId: 'brain',
    organName: 'Brain',
    system: 'nervous',
    clue: 'Click the folded control center inside the skull that integrates thought, sensory input, balance, and breathing control.',
    hint: 'Look inside the top of the cranial vault.',
    explanation: 'The cerebrum, cerebellum, and brainstem sit inside the cranial skull and connect directly down into the spinal cord.',
  },
  {
    id: 'c-liver',
    organId: 'liver',
    organName: 'Liver',
    system: 'digestive',
    clue: 'Find the large wedge-shaped reddish-brown gland tucked under the right side of the diaphragm that makes bile and filters portal blood.',
    hint: 'Check the upper-right abdomen (viewer’s left side in Front view).',
    explanation: 'The liver occupies the right upper abdominal quadrant directly beneath the diaphragm and sits beside the stomach.',
  },
  {
    id: 'c-stomach',
    organId: 'stomach',
    organName: 'Stomach',
    system: 'digestive',
    clue: 'Locate the J-shaped acid-churning pouch on the upper-left side of the abdomen below the esophagus.',
    hint: 'Look just to the anatomical left of the liver.',
    explanation: 'The stomach sits in the left upper quadrant, churning ingested food with hydrochloric acid and pepsin before releasing chyme into the small intestine.',
  },
  {
    id: 'c-kidneys',
    organId: 'kidneys',
    organName: 'Right and Left Kidneys',
    system: 'urinary',
    clue: 'Click the paired bean-shaped blood filters positioned against the back abdominal wall flanking the spine.',
    hint: 'Filter to Urinary System or rotate slightly toward the back/side.',
    explanation: 'Both kidneys sit retroperitoneally at T12–L3 behind the abdominal organs, filtering ~180 liters of plasma filtrate daily.',
  },
  {
    id: 'c-thyroid',
    organId: 'thyroid',
    organName: 'Thyroid Gland',
    system: 'endocrine',
    clue: 'Identify the butterfly-shaped endocrine gland wrapping around the front of the windpipe in the lower neck.',
    hint: 'Look at the anterior neck just below the larynx.',
    explanation: 'The thyroid gland sits directly over the upper trachea and secretes T3 and T4 hormones to regulate whole-body metabolic rate.',
  },
  {
    id: 'c-diaphragm',
    organId: 'diaphragm',
    organName: 'Diaphragm',
    system: 'respiratory',
    clue: 'Click the dome-shaped breathing muscle sheet separating the lungs and heart above from the stomach and liver below.',
    hint: 'Look directly beneath the lungs in the Respiratory System.',
    explanation: 'The diaphragm contracts downward like a piston during inhalation to drop lung pressure and draw air inward.',
  },
  {
    id: 'c-bladder',
    organId: 'bladder',
    organName: 'Urinary Bladder',
    system: 'urinary',
    clue: 'Locate the muscular pelvic reservoir at the base of the ureters that stores urine until micturition.',
    hint: 'Look inside the lower pelvic basin behind the pubic arch.',
    explanation: 'The urinary bladder expands smoothly via its detrusor smooth muscle wall and transitional epithelium as urine arrives from both ureters.',
  },
  {
    id: 'c-pancreas',
    organId: 'pancreas',
    organName: 'Pancreas',
    system: 'digestive',
    clue: 'Find the elongated gland nestled behind the stomach that supplies digestive enzymes AND insulin.',
    hint: 'Look behind the stomach between the liver and small intestine.',
    explanation: 'The pancreas spans horizontally behind the stomach; its acinar cells secrete digestive enzymes while Islets of Langerhans release insulin and glucagon.',
  },
  {
    id: 'c-femur',
    organId: 'femur',
    organName: 'Femur',
    system: 'skeletal',
    clue: 'Click the longest, strongest bone in the human body connecting the hip pelvis down to the knee.',
    hint: 'Inspect the upper leg in the Skeletal System.',
    explanation: 'The femur transmits full upper-body weight from the hip joint to the knee and supports total hip/knee arthroplasty implants.',
  },
  {
    id: 'c-biceps',
    organId: 'biceps',
    organName: 'Biceps',
    system: 'muscular',
    clue: 'Click the anterior upper-arm flexor muscle that contracts to bend the elbow.',
    hint: 'Look at the front of the upper arm in the Muscular System.',
    explanation: 'Biceps brachii flexes the elbow and supinates the forearm, working as an antagonist pair with the posterior triceps.',
  },
  {
    id: 'c-spinal-cord',
    organId: 'spinal-cord',
    organName: 'Spinal Cord',
    system: 'nervous',
    clue: 'Rotate to Back view or switch to Nervous System to click the glowing central neural cable running down the spine.',
    hint: 'Check along the midline posterior torso in the Nervous System.',
    explanation: 'The spinal cord travels inside the vertebral column from the brainstem to L1–L2, connecting the brain with peripheral nerves.',
  },
];

