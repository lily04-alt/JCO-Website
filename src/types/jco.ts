export type PageSlug =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'equipment'
  | 'mandates-qhse'
  | 'products'
  | 'projects'
  | 'careers'
  | 'contact'
  | 'rfq';

export type ImageAssetId =
  | 'refineryComplex'
  | 'fabWeldersPpe'
  | 'storageTankFarm'
  | 'blackEngineersPpe'
  | 'coatingTechniciansPpe'
  | 'maintenanceCrewValves'
  | 'epcEngineersSite'
  | 'powerPlantDaylight'
  | 'pipelinesPumpsSkid'
  | 'weldingMechanicalTools'
  | 'hydraulicTooling'
  | 'coatingCompressor'
  | 'ndtLiftingSafety'
  | 'precisionComponents'
  | 'procurementWarehouse'
  | 'offshoreMarine';

export interface ImageAssetEntry {
  id: ImageAssetId;
  src: string;
  alt: string;
  caption: string;
  slotHint: string;
  objectPosition?: string;
}

export type MandateStatus = 'Ongoing' | 'Completed';

export type MandateCategory =
  | 'Tank Recalibration & Cleaning'
  | 'Purging, Testing & NDT'
  | 'Fabrication & Mechanical'
  | 'Safety & Instrumentation'
  | 'Procurement & Coating';

export interface MandateRecord {
  id: string;
  year: 2025 | 2026;
  status: MandateStatus;
  client: string;
  description: string;
  category: MandateCategory;
  featured?: boolean;
  relatedServiceIds: string[];
}

export interface MandateMetrics {
  total: number;
  completed: number;
  ongoing: number;
  uniqueClients: number;
}

export interface EquipmentCatalogItem {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  specs: string[];
  imageId?: ImageAssetId;
  diagramVariant: 'hydraulic' | 'coating' | 'ndt' | 'valve' | 'bolting' | 'rigging';
  caption: string;
}

export interface IndustryItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  focusAreas: string[];
  imageId?: ImageAssetId;
  sceneVariant: 'offshore' | 'refinery' | 'tankfarm' | 'gaslng' | 'power' | 'industrial';
}

export interface MediaAsset {
  id: string;
  title: string;
  mp4: string;
  webm: string;
  poster: string;
  alt: string;
  objectPosition?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  oneLiner: string;
  summary: string;
  overview: string;
  capabilities: string[];
  deliverables: string;
  equipmentList: string[];
  standards: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
  graphicVariant: 'tank' | 'turnaround' | 'mechanical' | 'piping' | 'inspection' | 'coating' | 'logistics';
  imageId: ImageAssetId;
  mediaId: string;
}

export type ProductCategory =
  | 'All'
  | 'Hoses & Couplings'
  | 'Valves & Actuators'
  | 'Pipes & Flanges'
  | 'Pumps & Mechanical'
  | 'Maintenance Spares';

export interface ProductItem {
  id: string;
  partCode: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  materialGrade: string;
  pressureRating: string;
  standardSpec: string;
  description: string;
  unit: string;
  imageId: ImageAssetId;
  mediaId: string;
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  category: 'Procurement' | 'Maintenance' | 'Fabrication' | 'Inspection & Coating';
  sector: string;
  locationPlaceholder: string;
  scopeSummary: string;
  challenge: string;
  execution: string;
  outcomePlaceholder: string;
  imagePlaceholderLabel: string;
  imageId: ImageAssetId;
  mediaId: string;
}

export interface CareerRole {
  id: string;
  code: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export interface RfqLineItem {
  itemId: string;
  partCode: string;
  itemName: string;
  quantity: number;
  unit: string;
  notes: string;
}

export interface RfqFormPayload {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  deliveryState: string;
  urgency: 'Standard Schedule' | 'Priority Mobilization' | 'Framework Inquiry';
  projectScope: string;
}

export interface ContactFormPayload {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  department: 'Procurement & Tenders' | 'Engineering & Maintenance' | 'QHSE & Compliance' | 'General Corporate';
  message: string;
}
