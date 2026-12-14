import { DiseaseInfo } from './types';

export const DISEASES_DATA: DiseaseInfo[] = [
  {
    id: 'heart-attack',
    name: 'Heart Attack (Myocardial Infarction)',
    affectedOrganId: 'heart',
    affectedOrganName: 'Heart',
    category: 'Cardiovascular',
    simpleExplanation:
      'A sudden blockage of blood flow to a section of the heart muscle, starving cardiac tissue of oxygen.',
    whatHappensInBody:
      'When fatty atherosclerotic plaque inside a coronary artery ruptures, a blood clot rapidly forms and seals the vessel lumen. Downstream myocardial cells switch to anaerobic metabolism within seconds and begin sustaining irreversible necrosis if perfusion is not restored.',
    keyIndicators: [
      'Chest pressure or tightness radiating to the left arm, jaw, or back',
      'Shortness of breath, cold sweat, and sudden dizziness',
      'Elevated cardiac troponin biomarkers and ST-segment shifts on ECG',
    ],
    preventionAndAwareness: [
      'Maintain balanced blood pressure, LDL cholesterol, and blood glucose levels through routine checkups.',
      'Engage in regular aerobic physical activity and avoid tobacco exposure.',
      'Recognize emergency symptoms early and seek immediate medical care.',
    ],
    relatedDeviceIds: ['pacemaker', 'vad', 'artificial-heart'],
  },
  {
    id: 'arrhythmia',
    name: 'Cardiac Arrhythmia',
    affectedOrganId: 'heart',
    affectedOrganName: 'Heart',
    category: 'Cardiovascular',
    simpleExplanation:
      'An irregular heartbeat where the heart beats too fast (tachycardia), too slow (bradycardia), or chaotically.',
    whatHappensInBody:
      'Faulty electrical signaling in the SA node, AV node, or myocardial conduction pathways disrupts synchronized contraction between atria and ventricles, reducing pumping efficiency and raising clot or fainting risk.',
    keyIndicators: [
      'Fluttering sensations (palpitations) or skipped beats',
      'Fatigue, lightheadedness, or shortness of breath during mild effort',
      'Abnormal P-QRS-T timing intervals recorded via electrocardiography (ECG)',
    ],
    preventionAndAwareness: [
      'Monitor electrolyte balance (potassium and magnesium) and manage chronic stress.',
      'Limit excessive stimulants such as high-dose caffeine or nicotine.',
      'Follow periodic cardiac screenings if a family history of conduction disorders exists.',
    ],
    relatedDeviceIds: ['pacemaker'],
  },
  {
    id: 'coronary-artery-disease',
    name: 'Coronary Artery Disease (CAD)',
    affectedOrganId: 'heart',
    affectedOrganName: 'Heart',
    category: 'Cardiovascular',
    simpleExplanation:
      'Gradual narrowing of the blood vessels that supply oxygen-rich blood directly to the heart muscle.',
    whatHappensInBody:
      'Lipids, inflammatory cells, and fibrous tissue accumulate inside the arterial wall (atherosclerosis), stiffening the vessel and shrinking its cross-sectional area. During exercise or stress, restricted blood flow causes oxygen demand to exceed supply (ischemia).',
    keyIndicators: [
      'Exertional chest discomfort (angina) that eases with rest',
      'Reduced exercise tolerance and unexplained breathlessness',
      'Narrowed coronary lumen visible on angiographic imaging',
    ],
    preventionAndAwareness: [
      'Prioritize heart-healthy nutrition rich in fiber, unsaturated fats, and whole foods.',
      'Sustain at least 150 minutes of moderate aerobic movement per week.',
      'Control hypertension and diabetes through regular primary care monitoring.',
    ],
    relatedDeviceIds: ['vad', 'artificial-heart'],
  },
  {
    id: 'alzheimers',
    name: "Alzheimer's Disease",
    affectedOrganId: 'brain',
    affectedOrganName: 'Brain',
    category: 'Neurological',
    simpleExplanation:
      'A progressive neurodegenerative condition that gradually impairs memory, reasoning, and daily independence.',
    whatHappensInBody:
      'Abnormal beta-amyloid protein fragments accumulate as plaques between neurons while hyperphosphorylated tau proteins form tangles inside neurons. These aggregates disrupt axonal transport and trigger synaptic loss, particularly in the hippocampus and cerebral cortex.',
    keyIndicators: [
      'Progressive difficulty retaining newly learned information',
      'Challenges with spatial orientation, language retrieval, and planning',
      'Cortical and hippocampal volume reduction on structural MRI',
    ],
    preventionAndAwareness: [
      'Lifelong cognitive engagement, quality sleep, and social connection support neural reserve.',
      'Cardiovascular fitness protects cerebral microcirculation and brain health.',
      'Early neurological evaluation helps families plan supportive care environments.',
    ],
    relatedDeviceIds: ['dbs', 'bci'],
  },
  {
    id: 'epilepsy',
    name: 'Epilepsy',
    affectedOrganId: 'brain',
    affectedOrganName: 'Brain',
    category: 'Neurological',
    simpleExplanation:
      'A neurological disorder characterized by recurring, unprovoked seizures caused by bursts of synchronized electrical activity.',
    whatHappensInBody:
      'An imbalance between excitatory (glutamate) and inhibitory (GABA) neurotransmission causes networks of cortical neurons to fire in excessive, hypersynchronous waves, temporarily overriding normal motor, sensory, or conscious processing.',
    keyIndicators: [
      'Brief episodes of staring, involuntary muscle jerks, or loss of awareness',
      'Sensory auras (unusual smells, visual flashes) preceding an event',
      'Characteristic spike-and-wave electrical discharges on EEG monitoring',
    ],
    preventionAndAwareness: [
      'Maintain consistent sleep schedules and avoid known individual seizure triggers.',
      'Ensure safe environments and educate peers on basic seizure first-aid awareness.',
      'Regular neurological follow-up helps calibrate preventive management strategies.',
    ],
    relatedDeviceIds: ['dbs', 'bci'],
  },
  {
    id: 'parkinsons',
    name: "Parkinson's Disease",
    affectedOrganId: 'brain',
    affectedOrganName: 'Brain',
    category: 'Neurological',
    simpleExplanation:
      'A movement disorder caused by the gradual loss of dopamine-producing neurons in deep brain motor circuits.',
    whatHappensInBody:
      'Degeneration of neurons in the substantia nigra lowers dopamine supply to the basal ganglia. Without adequate dopaminergic modulation, motor control loops become overly inhibited, producing tremor, muscle rigidity, and slowed movement (bradykinesia).',
    keyIndicators: [
      'Resting hand or finger tremor and muscular stiffness',
      'Slowness in initiating movement and shortened walking stride',
      'Changes in balance posture and fine handwriting amplitude',
    ],
    preventionAndAwareness: [
      'Regular physical exercise, balance training, and mobility routines preserve motor pathways.',
      'Minimize long-term exposure to agricultural neurotoxins and solvents.',
      'Supportive physiotherapy and assistive technologies greatly enhance daily autonomy.',
    ],
    relatedDeviceIds: ['dbs', 'bci'],
  },
  {
    id: 'asthma',
    name: 'Asthma',
    affectedOrganId: 'lungs',
    affectedOrganName: 'Lungs',
    category: 'Respiratory',
    simpleExplanation:
      'A chronic inflammatory airway condition causing episodic narrowing, swelling, and excess mucus in the bronchi.',
    whatHappensInBody:
      'Upon exposure to allergens, cold air, or exercise triggers, bronchial smooth muscle constricts (bronchospasm) while airway walls swell and secrete thick mucus. This sharply increases airway resistance, making exhalation labored.',
    keyIndicators: [
      'High-pitched wheezing sound during exhalation',
      'Chest tightness, persistent dry cough, and shortness of breath',
      'Reduced peak expiratory flow rate during flare-ups',
    ],
    preventionAndAwareness: [
      'Identify and reduce exposure to environmental triggers such as dust mites, smoke, and pollen.',
      'Monitor indoor air quality and humidity levels.',
      'Maintain regular respiratory checkups to keep airway inflammation well understood.',
    ],
    relatedDeviceIds: ['ventilator', 'oxygen-concentrator'],
  },
  {
    id: 'pneumonia',
    name: 'Pneumonia',
    affectedOrganId: 'lungs',
    affectedOrganName: 'Lungs',
    category: 'Respiratory',
    simpleExplanation:
      'An infection that inflames the microscopic air sacs (alveoli) in one or both lungs, filling them with fluid or pus.',
    whatHappensInBody:
      'Bacterial, viral, or fungal pathogens invade the lower respiratory tract, provoking an immune response that floods alveoli with inflammatory exudate. Fluid accumulation thickens the gas-exchange barrier, blocking oxygen diffusion into pulmonary capillaries.',
    keyIndicators: [
      'Productive cough, fever, chills, and pleuritic chest discomfort',
      'Rapid shallow breathing and lowered blood oxygen saturation (SpO2)',
      'Localized alveolar consolidation visible on chest radiographs',
    ],
    preventionAndAwareness: [
      'Practice consistent hand hygiene and stay current with recommended respiratory immunizations.',
      'Avoid smoking, which paralyzes protective airway cilia.',
      'Seek timely clinical evaluation when persistent high fever accompanies breathing difficulty.',
    ],
    relatedDeviceIds: ['ventilator', 'oxygen-concentrator'],
  },
  {
    id: 'copd',
    name: 'Chronic Obstructive Pulmonary Disease (COPD)',
    affectedOrganId: 'lungs',
    affectedOrganName: 'Lungs',
    category: 'Respiratory',
    simpleExplanation:
      'A long-term progressive lung condition combining chronic airway inflammation and destruction of alveolar walls.',
    whatHappensInBody:
      'Chronic irritant exposure degrades elastic fibers surrounding alveoli (emphysema) and thickens bronchial walls (chronic bronchitis). Air sacs merge into larger, less efficient spaces, trapping stale CO2-rich air and shrinking total gas-exchange surface area.',
    keyIndicators: [
      'Persistent shortness of breath during everyday exertion',
      'Chronic mucus-producing cough and reduced exercise stamina',
      'Decreased FEV1/FVC airflow ratio on spirometry testing',
    ],
    preventionAndAwareness: [
      'Avoid tobacco smoke and use protective masks around occupational dust or chemical fumes.',
      'Pulmonary rehabilitation exercises help strengthen respiratory musculature.',
      'Early lung function screening aids in slowing progression.',
    ],
    relatedDeviceIds: ['ventilator', 'oxygen-concentrator'],
  },
  {
    id: 'kidney-stones',
    name: 'Kidney Stones (Nephrolithiasis)',
    affectedOrganId: 'kidneys',
    affectedOrganName: 'Kidneys',
    category: 'Renal',
    simpleExplanation:
      'Hard crystalline mineral deposits that form inside the kidney pelvis when urine becomes overly concentrated.',
    whatHappensInBody:
      'When water volume drops relative to dissolved solutes (such as calcium oxalate or uric acid), crystals nucleate and aggregate into solid stones. As a stone migrates into the narrow muscular ureter, it obstructs urine flow and triggers painful ureteral spasms.',
    keyIndicators: [
      'Sharp, cramping flank or lower back pain radiating toward the groin',
      'Microscopic or visible blood in urine and frequent urge to urinate',
      'Mineral calculi detectable via renal ultrasound or CT scan',
    ],
    preventionAndAwareness: [
      'Maintain consistent daily hydration so urine remains pale and diluted.',
      'Balance dietary sodium and animal protein intake.',
      'Routine awareness of hydration habits during hot weather or intense exercise reduces risk.',
    ],
    relatedDeviceIds: ['dialysis'],
  },
  {
    id: 'ckd',
    name: 'Chronic Kidney Disease (CKD)',
    affectedOrganId: 'kidneys',
    affectedOrganName: 'Kidneys',
    category: 'Renal',
    simpleExplanation:
      'A gradual, long-term decline in the kidneys’ ability to filter blood wastes and balance body fluids.',
    whatHappensInBody:
      'Persistent stress from high blood pressure or elevated blood glucose damages delicate glomerular capillaries over months or years. Surviving nephrons hyperfilter to compensate, causing progressive scarring (glomerulosclerosis) and declining Glomerular Filtration Rate (GFR).',
    keyIndicators: [
      'Often silent in early stages; later fatigue, ankle swelling, and altered urination',
      'Persistent protein (albumin) leakage into urine',
      'Declining estimated GFR and rising serum creatinine over time',
    ],
    preventionAndAwareness: [
      'Keep blood pressure and blood sugar within healthy ranges through lifestyle and regular checkups.',
      'Stay well hydrated and avoid unmonitored overuse of kidney-straining pain relievers.',
      'Periodic urine and blood screenings enable early detection before severe nephron loss.',
    ],
    relatedDeviceIds: ['dialysis', 'artificial-kidney'],
  },
  {
    id: 'kidney-failure',
    name: 'Kidney Failure (End-Stage Renal Disease)',
    affectedOrganId: 'kidneys',
    affectedOrganName: 'Kidneys',
    category: 'Renal',
    simpleExplanation:
      'Advanced loss of renal function (typically <15% capacity) where kidneys can no longer sustain chemical homeostasis alone.',
    whatHappensInBody:
      'Because functional nephron mass has fallen below critical thresholds, nitrogenous wastes (urea, creatinine), potassium, and excess fluid accumulate in the bloodstream (uremia), disrupting cardiac rhythm, acid-base balance, and bone mineral metabolism.',
    keyIndicators: [
      'Severe fatigue, fluid retention (edema), nausea, and shortness of breath',
      'Markedly elevated blood urea nitrogen (BUN), creatinine, and potassium',
      'Requirement for renal replacement therapy (dialysis or transplantation)',
    ],
    preventionAndAwareness: [
      'Early management of hypertension, diabetes, and CKD slows progression toward renal failure.',
      'Education on dietary sodium, potassium, and fluid literacy supports long-term care.',
      'Understanding dialysis and bioartificial kidney options empowers informed engineering & clinical discussions.',
    ],
    relatedDeviceIds: ['dialysis', 'artificial-kidney'],
  },
];
