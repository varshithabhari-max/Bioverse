export type OrganId = 'heart' | 'brain' | 'lungs' | 'kidneys';

export type NavSection =
  | 'home'
  | 'anatomy'
  | 'organs'
  | 'diseases'
  | 'devices'
  | 'artificial'
  | 'quiz'
  | 'about';

export interface OrganSubStructure {
  id: string;
  name: string;
  role: string;
  details: string;
}

export interface OrganProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface OrganMetric {
  label: string;
  value: string;
  unit: string;
  note: string;
}

export interface OrganInfo {
  id: OrganId;
  name: string;
  system: string;
  tagline: string;
  accentHex: string;
  location: string;
  structureSummary: string;
  subStructuresTitle: string;
  subStructures: OrganSubStructure[];
  functions: string[];
  processTitle: string;
  processSteps: OrganProcessStep[];
  extraOverviewTitle: string;
  extraOverviewText: string;
  commonDiseaseIds: string[];
  deviceIds: string[];
  metrics: OrganMetric[];
}

export interface DiseaseInfo {
  id: string;
  name: string;
  affectedOrganId: OrganId;
  affectedOrganName: string;
  category: string;
  simpleExplanation: string;
  whatHappensInBody: string;
  keyIndicators: string[];
  preventionAndAwareness: string[];
  relatedDeviceIds: string[];
}

export type DeviceCategory =
  | 'Cardiovascular'
  | 'Neurological'
  | 'Respiratory'
  | 'Renal'
  | 'Sensory & Motor';

export interface DeviceInfo {
  id: string;
  name: string;
  category: DeviceCategory;
  supportsOrganOrFunction: string;
  linkedOrganId?: OrganId;
  imageUrl?: string;
  diagramType:
    | 'pacemaker'
    | 'artificial-heart'
    | 'dialysis'
    | 'ventilator'
    | 'cochlear'
    | 'prosthetic'
    | 'dbs'
    | 'vad'
    | 'bci'
    | 'oxygen-concentrator';
  whatItIs: string;
  whyItIsUsed: string;
  howItWorksSteps: string[];
  realWorldApplications: string[];
  engineeringSpecs: { label: string; value: string }[];
}

export type TechnologyStatus = 'Clinical Standard' | 'Clinical Trial / Emerging' | 'Experimental Research';

export interface ArtificialOrganComparisonRow {
  metric: string;
  naturalValue: string;
  artificialValue: string;
  naturalScore: number; // 0-100 for chart
  artificialScore: number; // 0-100 for chart
}

export interface ArtificialOrganInfo {
  id: string;
  name: string;
  naturalOrgan: string;
  status: TechnologyStatus;
  statusDetail: string;
  imageUrl?: string;
  naturalFunctionReplaced: string;
  whyNeeded: string;
  howTechnologyWorks: string;
  currentApplications: string[];
  limitations: string[];
  futureDevelopments: string[];
  comparisonRows: ArtificialOrganComparisonRow[];
}

export type QuizCategory =
  | 'Organ Systems'
  | 'Organ Functions'
  | 'Diseases'
  | 'Biomedical Devices'
  | 'Artificial Organs';

export interface QuizQuestion {
  id: number;
  category: QuizCategory;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export type AnatomySystemKey =
  | 'nervous'
  | 'respiratory'
  | 'cardiovascular'
  | 'digestive'
  | 'urinary'
  | 'endocrine'
  | 'reproductive'
  | 'skeletal'
  | 'muscular'
  | 'integumentary';

export type SystemId = 'all' | AnatomySystemKey;

export type SexMode = 'female' | 'male';

export interface SystemMetadata {
  id: AnatomySystemKey;
  name: string;
  shortName: string;
  accentHex: string;
  summary: string;
}

export interface CompleteOrganData {
  id: string;
  name: string;
  system: AnatomySystemKey;
  sexSpecific?: SexMode;
  location: string;
  beginnerSummary: string;
  mainFunctions: string[];
  structureAndParts: string;
  howItWorks: string;
  connectsWith: string[];
  commonDiseases: string[];
  biomedicalEngineering: string;
  interestingFacts: string[];
  coreOrganId?: OrganId;
  linkedDiseaseIds?: string[];
  linkedDeviceIds?: string[];
  linkedArtificialId?: string;
}

export interface LearningProgress {
  exploredOrgans: OrganId[];
  exploredAnatomyIds: string[];
  exploredDiseases: string[];
  exploredDevices: string[];
  exploredArtificialOrgans: string[];
  completedSections: NavSection[];
  bestQuizScore: number | null;
  lastQuizScore: number | null;
  challengeBestScore: number | null;
  totalQuestionsAttempted: number;
}

