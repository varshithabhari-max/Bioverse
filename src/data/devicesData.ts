import { DeviceInfo } from './types';

export const DEVICES_DATA: DeviceInfo[] = [
  {
    id: 'pacemaker',
    name: 'Cardiac Pacemaker',
    category: 'Cardiovascular',
    supportsOrganOrFunction: 'Heart (SA/AV Electrical Conduction)',
    linkedOrganId: 'heart',
    imageUrl: '/src/assets/images/device_pacemaker_vad_1796306087885.jpg',
    diagramType: 'pacemaker',
    whatItIs:
      'A small, battery-powered implantable electronic pulse generator placed beneath the collarbone skin, connected to the heart chambers via insulated flexible electrode leads.',
    whyItIsUsed:
      'Used when the heart’s natural Sinoatrial (SA) node or AV conduction pathway fires too slowly (bradycardia) or skips beats (heart block), preventing adequate oxygen delivery to the brain and body.',
    howItWorksSteps: [
      'Sensing: Electrode tips inside the right atrium and/or right ventricle continuously detect intrinsic myocardial electrical depolarization.',
      'Timing Logic: A low-power microprocessor checks whether a natural heartbeat occurs within the programmed millisecond interval.',
      'Pacing Pulse: If no intrinsic beat is detected, the titanium pulse generator delivers a micro-ampere electrical stimulus down the lead.',
      'Capture & Contraction: The electrical pulse depolarizes adjacent cardiac muscle cells, triggering a coordinated heartbeat.',
    ],
    realWorldApplications: [
      'Dual-chamber pacing for sick sinus syndrome and complete AV heart block',
      'Leadless capsule pacemakers delivered directly inside the right ventricle via catheter',
      'Rate-responsive pacing using built-in accelerometers to speed up heart rate during exercise',
    ],
    engineeringSpecs: [
      { label: 'Housing Material', value: 'Biocompatible Grade-5 Titanium' },
      { label: 'Power Source', value: 'Lithium-Iodide Cell (8–15 yr life)' },
      { label: 'Pulse Amplitude', value: '0.5 – 5.0 V (0.4 ms width)' },
    ],
  },
  {
    id: 'artificial-heart',
    name: 'Total Artificial Heart (TAH)',
    category: 'Cardiovascular',
    supportsOrganOrFunction: 'Heart (Biventricular Pumping Replacement)',
    linkedOrganId: 'heart',
    imageUrl: '/src/assets/images/device_pacemaker_vad_1796306087885.jpg',
    diagramType: 'artificial-heart',
    whatItIs:
      'A mechanical prosthetic pump surgically implanted after removing both failing natural ventricles, completely taking over pulmonary and systemic blood circulation.',
    whyItIsUsed:
      'Used as a bridge-to-transplant for patients with severe end-stage biventricular heart failure who cannot be stabilized by medications or single-side assist pumps.',
    howItWorksSteps: [
      'Venous Inflow: Natural atria are sutured to artificial inflow cuffs directing blood into two synthetic ventricular chambers.',
      'Pneumatic or Electro-Hydraulic Actuation: An external pneumatic driver or internal motor pushes a flexible diaphragm inward.',
      'Unidirectional Valves: Four mechanical tilting-disc or bioprosthetic valves prevent backward regurgitation.',
      'Dual Ejection: Right artificial chamber pumps blood to the lungs while the left chamber ejects blood into the aorta.',
    ],
    realWorldApplications: [
      'Bridge-to-transplantation keeping critically ill patients alive until a donor heart matches',
      'Portable wearable pneumatic drivers enabling patients to leave the ICU and return home',
      'Autoregulated biocompatible designs (e.g., CARMAT) adapting output to venous return',
    ],
    engineeringSpecs: [
      { label: 'Peak Flow Output', value: 'Up to 9.5 L/min' },
      { label: 'Diaphragm Polymer', value: 'Segmented Polyurethane / Bovine Pericardium' },
      { label: 'Valve Architecture', value: '4 Unidirectional Mechanical/Bio Valves' },
    ],
  },
  {
    id: 'dialysis',
    name: 'Hemodialysis Machine',
    category: 'Renal',
    supportsOrganOrFunction: 'Kidneys (Blood Filtration & Fluid Balance)',
    linkedOrganId: 'kidneys',
    imageUrl: '/src/assets/images/device_dialysis_kidney_1796306088328.jpg',
    diagramType: 'dialysis',
    whatItIs:
      'An extracorporeal biomedical filtration system that routes a patient’s blood through thousands of semi-permeable hollow polymer fibers bathed in purified dialysate fluid.',
    whyItIsUsed:
      'Used in acute kidney injury and End-Stage Renal Disease (ESRD) when failing kidneys can no longer remove urea, creatinine, excess potassium, or surplus water from the bloodstream.',
    howItWorksSteps: [
      'Vascular Access & Pump: A peristaltic roller pump draws blood safely from an arteriovenous fistula at 250–450 mL/min.',
      'Anticoagulation & Pressure Sensors: Heparin infusion prevents clotting inside tubing while pressure & air-bubble detectors monitor safety.',
      'Counter-Current Diffusion: Inside the dialyzer cartridge, blood flows one way through hollow fibers while dialysate flows in the opposite direction outside.',
      'Ultrafiltration & Return: Concentration gradients pull urea/potassium out across pores, pressure removes excess water, and purified blood returns.',
    ],
    realWorldApplications: [
      'Outpatient clinic hemodialysis (typically 3 sessions per week, 4 hours each)',
      'Continuous Renal Replacement Therapy (CRRT) in hospital intensive care units',
      'Home nocturnal hemodialysis systems improving cardiovascular stability',
    ],
    engineeringSpecs: [
      { label: 'Hollow Fibers', value: '10,000+ Polysulfone Capillaries' },
      { label: 'Blood Flow Rate', value: '250 – 450 mL/min' },
      { label: 'Pore Cutoff', value: '< 65 kDa (retains albumin/RBCs)' },
    ],
  },
  {
    id: 'ventilator',
    name: 'Mechanical Ventilator',
    category: 'Respiratory',
    supportsOrganOrFunction: 'Lungs (Positive-Pressure Gas Ventilation)',
    linkedOrganId: 'lungs',
    diagramType: 'ventilator',
    whatItIs:
      'A microprocessor-controlled positive-pressure breathing apparatus that delivers precisely blended oxygen and air into the lungs when spontaneous breathing fails.',
    whyItIsUsed:
      'Used during general anesthesia, severe pneumonia, COPD exacerbations, or acute respiratory distress syndrome (ARDS) to maintain arterial oxygenation and clear carbon dioxide.',
    howItWorksSteps: [
      'Gas Blending: Precision proportional valves mix pressurized medical oxygen (FiO2 21%–100%) and filtered medical air.',
      'Inspiratory Delivery: A turbine or pneumatic valve pushes controlled tidal volume (e.g., 450 mL) or inspiratory pressure into the endotracheal tube.',
      'PEEP Maintenance: Positive End-Expiratory Pressure keeps fragile alveoli gently open at the end of exhalation.',
      'Feedback Control: Flow and pressure sensors sample airway mechanics 100+ times/sec to synchronize with any spontaneous patient breath.',
    ],
    realWorldApplications: [
      'ICU life support for acute respiratory failure and severe viral/bacterial pneumonia',
      'Operating room anesthesia workstations during thoracic or cardiac surgery',
      'Non-invasive BiPAP/CPAP masks for sleep apnea and early COPD support',
    ],
    engineeringSpecs: [
      { label: 'FiO2 Range', value: '21% – 100% O2 Blend' },
      { label: 'Tidal Volume', value: '20 – 2,000 mL Controlled' },
      { label: 'PEEP Range', value: '0 – 35 cmH2O' },
    ],
  },
  {
    id: 'cochlear',
    name: 'Cochlear Implant',
    category: 'Sensory & Motor',
    supportsOrganOrFunction: 'Inner Ear / Auditory Nerve Pathway',
    diagramType: 'cochlear',
    whatItIs:
      'A neuroprosthetic system with an external sound processor and an internal multi-channel electrode array threaded into the spiral cochlea of the inner ear.',
    whyItIsUsed:
      'Used for severe-to-profound sensorineural hearing loss where damaged cochlear hair cells can no longer convert sound vibrations into auditory nerve signals.',
    howItWorksSteps: [
      'Acoustic Capture: External microphones behind the ear pick up speech and ambient sound waves.',
      'Digital Spectral Processing: A DSP chip splits audio into frequency bands and encodes them into digital pulse instructions.',
      'Transcutaneous RF Link: An external magnetic coil transmits power and encoded data wirelessly across intact skin to the internal receiver.',
      'Tonotopic Stimulation: 12–24 platinum-iridium electrodes stimulate different spatial regions of the cochlear auditory nerve directly.',
    ],
    realWorldApplications: [
      'Restoring speech comprehension in congenitally deaf children during critical language years',
      'Auditory rehabilitation in adults with progressive hair-cell degeneration',
      'Directional dual-microphone beamforming for noisy classroom environments',
    ],
    engineeringSpecs: [
      { label: 'Electrode Channels', value: '12 – 24 Platinum-Iridium Contacts' },
      { label: 'Signal Transmission', value: 'Transcutaneous RF Inductive Coil' },
      { label: 'Carrier Material', value: 'Medical-Grade Silicone Elastomer' },
    ],
  },
  {
    id: 'prosthetic',
    name: 'Myoelectric Prosthetic Limbs',
    category: 'Sensory & Motor',
    supportsOrganOrFunction: 'Musculoskeletal Limb Function & Motor Control',
    diagramType: 'prosthetic',
    whatItIs:
      'Advanced electromechanical artificial limbs driven by brushless servo motors and controlled by surface electromyography (sEMG) sensors reading residual muscle signals.',
    whyItIsUsed:
      'Used following upper or lower limb amputation or congenital limb difference to restore natural grasping, walking gait symmetry, and daily functional independence.',
    howItWorksSteps: [
      'Biopotential Sensing: Surface EMG electrodes on the residual limb detect microvolt electrical potentials when the user intends to flex or extend.',
      'Pattern Recognition: Embedded machine-learning filters classify signal patterns into specific grip or joint commands.',
      'Actuation: Lightweight carbon-fiber linkages and miniature geared motors articulate individual fingers or powered knee/ankle joints.',
      'Sensory Feedback: Pressure sensors in prosthetic fingertips send tactile vibration or neural feedback back to the user.',
    ],
    realWorldApplications: [
      'Multi-articulating bionic hands capable of precision pinch, power grip, and key grasp',
      'Microprocessor-controlled prosthetic knees adapting damping in real time for stairs and slopes',
      'Osseointegrated titanium bone anchors eliminating socket chafing',
    ],
    engineeringSpecs: [
      { label: 'Structural Frame', value: 'Aerospace Carbon Fiber & Titanium' },
      { label: 'Control Input', value: 'Surface EMG (10–500 µV)' },
      { label: 'Response Latency', value: '< 100 ms Intention-to-Motion' },
    ],
  },
  {
    id: 'dbs',
    name: 'Deep Brain Stimulation (DBS) Device',
    category: 'Neurological',
    supportsOrganOrFunction: 'Brain (Basal Ganglia & Motor Circuit Modulation)',
    linkedOrganId: 'brain',
    imageUrl: '/src/assets/images/device_neuro_bci_1796306088717.jpg',
    diagramType: 'dbs',
    whatItIs:
      'A neurosurgical implantable system functioning like a "brain pacemaker," delivering calibrated high-frequency electrical pulses to deep subcortical nuclei.',
    whyItIsUsed:
      'Used to treat medication-refractory Parkinson’s disease tremors, essential tremor, dystonia, and drug-resistant epilepsy by calming pathological neural oscillations.',
    howItWorksSteps: [
      'Stereotactic Lead Placement: Thin insulated leads with 4–8 micro-contacts are guided with millimeter precision into the subthalamic nucleus or globus pallidus.',
      'Subcutaneous Tunneling: Extension wires run beneath the skin of the neck to an implantable pulse generator (IPG) near the chest.',
      'High-Frequency Modulation: The IPG emits continuous or adaptive pulses (typically 130 Hz) that override abnormal burst firing.',
      'Closed-Loop Sensing: Newer adaptive DBS units record local field potentials (beta waves) and scale stimulation dynamically.',
    ],
    realWorldApplications: [
      'Dramatic reduction of resting tremor and rigidity in Parkinson’s disease',
      'Anterior thalamic nucleus stimulation for drug-resistant focal epilepsy',
      'Directional segmented leads steering current away from neighboring side-effect pathways',
    ],
    engineeringSpecs: [
      { label: 'Stimulation Frequency', value: '60 – 185 Hz (Typ. 130 Hz)' },
      { label: 'Lead Diameter', value: '1.27 mm Platinum-Iridium Array' },
      { label: 'Targeting Accuracy', value: '< 1.0 mm Stereotactic MRI' },
    ],
  },
  {
    id: 'vad',
    name: 'Ventricular Assist Device (VAD)',
    category: 'Cardiovascular',
    supportsOrganOrFunction: 'Heart (Left/Right Ventricular Pumping Support)',
    linkedOrganId: 'heart',
    imageUrl: '/src/assets/images/device_pacemaker_vad_1796306087885.jpg',
    diagramType: 'vad',
    whatItIs:
      'An implantable continuous-flow miniature rotary blood pump that assists a weakened natural ventricle (usually the left ventricle, LVAD) without removing the native heart.',
    whyItIsUsed:
      'Used in advanced heart failure and post-infarction cardiomyopathy either as long-term destination therapy or as a bridge to heart transplantation.',
    howItWorksSteps: [
      'Inflow Cannula: Draws oxygenated blood directly from the apex of the weakened left ventricle.',
      'Mag-Lev Impeller: A magnetically levitated rotor spins without mechanical bearings (preventing blood cell shear damage) at 2,400–3,200 RPM.',
      'Outflow Graft: Propels continuous pressurized blood into the ascending aorta to perfuse vital organs.',
      'External Controller: A thin percutaneous driveline connects to wearable battery packs and flow monitors.',
    ],
    realWorldApplications: [
      'Destination therapy allowing severe heart failure patients to live actively for 5–10+ years',
      'Bridge-to-recovery allowing fatigued myocardium time to rest and remodel',
      'Magnetically levitated centrifugal pumps minimizing thrombosis risk',
    ],
    engineeringSpecs: [
      { label: 'Rotor Suspension', value: 'Full Magnetic Levitation (Zero Friction)' },
      { label: 'Operating Speed', value: '2,400 – 3,200 RPM' },
      { label: 'Flow Capacity', value: 'Up to 10 L/min Continuous' },
    ],
  },
  {
    id: 'bci',
    name: 'Brain-Computer Interface (BCI)',
    category: 'Neurological',
    supportsOrganOrFunction: 'Brain (Direct Cortical Signal Decoding)',
    linkedOrganId: 'brain',
    imageUrl: '/src/assets/images/device_neuro_bci_1796306088717.jpg',
    diagramType: 'bci',
    whatItIs:
      'A direct communication pathway translating recorded cortical neural activity into digital control commands for external computers, speech synthesizers, or robotic limbs.',
    whyItIsUsed:
      'Used to restore communication and environmental agency for individuals with severe paralysis, spinal cord injury, or amyotrophic lateral sclerosis (ALS).',
    howItWorksSteps: [
      'Neural Recording: Non-invasive scalp EEG caps or invasive cortical microelectrode arrays capture motor-cortex spike trains.',
      'Signal Conditioning: Low-noise amplifiers filter 60 Hz interference and digitize microvolt action potentials.',
      'Machine Learning Decoding: Neural decoders map firing rates across electrodes into intended cursor velocity or phoneme speech patterns.',
      'Closed-Loop Feedback: Visual or tactile feedback lets the user refine neural control through neuroplasticity.',
    ],
    realWorldApplications: [
      'Cursor typing and digital communication for locked-in patients',
      'High-speed neural speech synthesis decoding attempted vocalizations at 60+ words/min',
      'Controlling multi-degree-of-freedom robotic arms directly from motor cortex intent',
    ],
    engineeringSpecs: [
      { label: 'Channel Density', value: '64 – 1,024+ Microelectrodes' },
      { label: 'Sampling Rate', value: '20 – 30 kHz (Spike Band)' },
      { label: 'Substrate', value: 'Flexible Polyimide / Silicon' },
    ],
  },
  {
    id: 'oxygen-concentrator',
    name: 'Medical Oxygen Concentrator',
    category: 'Respiratory',
    supportsOrganOrFunction: 'Lungs (Enriched Inspired Oxygen Supply)',
    linkedOrganId: 'lungs',
    diagramType: 'oxygen-concentrator',
    whatItIs:
      'An electrically powered gas-separation device that extracts nitrogen from ambient room air using Pressure Swing Adsorption (PSA) to deliver 90–95% pure oxygen.',
    whyItIsUsed:
      'Used by patients with COPD, chronic hypoxemia, or post-pneumonia recovery who need continuous supplemental oxygen without relying on heavy high-pressure oxygen tanks.',
    howItWorksSteps: [
      'Air Intake & Filtration: Room air (78% N2, 21% O2) is drawn through particulate dust filters and compressed.',
      'Zeolite Sieve Beds: Compressed air enters cylinders packed with synthetic aluminum-silicate zeolite crystals that selectively adsorb nitrogen under pressure.',
      'Oxygen Collection: Concentrated oxygen (~93% purity) passes cleanly out into a surge reservoir tank.',
      'Pressure Swing Regeneration: While Bed A delivers O2, Bed B depressurizes to vent trapped nitrogen back to the room.',
    ],
    realWorldApplications: [
      'Home continuous oxygen therapy for chronic COPD patients',
      'Lightweight portable battery concentrators enabling air travel and mobility',
      'Hospital PSA oxygen plants generating reliable clinical supply on-site',
    ],
    engineeringSpecs: [
      { label: 'Output Purity', value: '90% – 96% Medical O2' },
      { label: 'Flow Rate', value: '1 – 10 L/min Adjustable' },
      { label: 'Adsorbent Medium', value: 'Lithium-Zeolite Molecular Sieve' },
    ],
  },
];
