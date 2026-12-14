import { AnatomySystemKey, CompleteOrganData, SexMode, SystemMetadata } from './types';
import { NERVOUS_RESP_CARDIO_ORGANS } from './systems/neuroRespCardio';
import { DIGESTIVE_URINARY_ENDOCRINE_ORGANS } from './systems/digestiveUrinaryEndocrine';
import { REPRO_SKELETAL_MUSCULAR_INTEG_ORGANS } from './systems/reproSkeletalMuscularInteg';

export const SYSTEMS_META: Record<AnatomySystemKey, SystemMetadata> = {
  nervous: {
    id: 'nervous',
    name: 'Nervous System',
    shortName: 'Nervous',
    accentHex: '#8B5CF6',
    summary: 'High-speed electrochemical network governing sensation, cognition, reflexes, and organ coordination.',
  },
  respiratory: {
    id: 'respiratory',
    name: 'Respiratory System',
    shortName: 'Respiratory',
    accentHex: '#06B6D4',
    summary: 'Airways, lungs, and diaphragm conducting atmospheric oxygen into blood and clearing CO2.',
  },
  cardiovascular: {
    id: 'cardiovascular',
    name: 'Cardiovascular System',
    shortName: 'Cardiovascular',
    accentHex: '#F43F5E',
    summary: 'Four-chambered heart and vascular pipelines sustaining continuous blood perfusion.',
  },
  digestive: {
    id: 'digestive',
    name: 'Digestive System',
    shortName: 'Digestive',
    accentHex: '#F59E0B',
    summary: 'Alimentary tract and accessory glands breaking down food into absorbable molecular fuel.',
  },
  urinary: {
    id: 'urinary',
    name: 'Urinary System',
    shortName: 'Urinary',
    accentHex: '#14B8A6',
    summary: 'Renal filtration and excretion system maintaining fluid, electrolyte, and acid-base balance.',
  },
  endocrine: {
    id: 'endocrine',
    name: 'Endocrine System',
    shortName: 'Endocrine',
    accentHex: '#EC4899',
    summary: 'Hormone-secreting glands coordinating metabolism, growth, stress, sleep, and blood sugar.',
  },
  reproductive: {
    id: 'reproductive',
    name: 'Reproductive System',
    shortName: 'Reproductive',
    accentHex: '#A855F7',
    summary: 'Male and female anatomical organs enabling gamete production, hormone regulation, and reproduction.',
  },
  skeletal: {
    id: 'skeletal',
    name: 'Skeletal System',
    shortName: 'Skeletal',
    accentHex: '#E2E8F0',
    summary: 'Rigid bony framework protecting vital organs, anchoring muscles, and producing blood cells.',
  },
  muscular: {
    id: 'muscular',
    name: 'Muscular System',
    shortName: 'Muscular',
    accentHex: '#EF4444',
    summary: 'Contractile skeletal muscle groups generating joint motion, posture stability, and body heat.',
  },
  integumentary: {
    id: 'integumentary',
    name: 'Integumentary System',
    shortName: 'Integumentary',
    accentHex: '#38BDF8',
    summary: 'Outer protective skin envelope with hair follicles, sweat glands, and oil-producing sebaceous glands.',
  },
};

export const SYSTEMS_LIST: SystemMetadata[] = [
  SYSTEMS_META.nervous,
  SYSTEMS_META.respiratory,
  SYSTEMS_META.cardiovascular,
  SYSTEMS_META.digestive,
  SYSTEMS_META.urinary,
  SYSTEMS_META.endocrine,
  SYSTEMS_META.reproductive,
  SYSTEMS_META.skeletal,
  SYSTEMS_META.muscular,
  SYSTEMS_META.integumentary,
];

export const ALL_ANATOMY_ORGANS: CompleteOrganData[] = [
  ...NERVOUS_RESP_CARDIO_ORGANS,
  ...DIGESTIVE_URINARY_ENDOCRINE_ORGANS,
  ...REPRO_SKELETAL_MUSCULAR_INTEG_ORGANS,
];

export const ANATOMY_ORGAN_MAP: Record<string, CompleteOrganData> = Object.fromEntries(
  ALL_ANATOMY_ORGANS.map((organ) => [organ.id, organ])
);

export function getVisibleOrgansForSex(sexMode: SexMode): CompleteOrganData[] {
  return ALL_ANATOMY_ORGANS.filter(
    (organ) => !organ.sexSpecific || organ.sexSpecific === sexMode
  );
}
