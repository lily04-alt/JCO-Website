import { FEATURES } from '../config/features';
import type {
  ContactFormPayload,
  EquipmentCatalogItem,
  MandateCategory,
  MandateMetrics,
  MandateRecord,
  MandateStatus,
  PageSlug,
  ProductCategory,
  ProductItem,
  RfqFormPayload,
  RfqLineItem,
} from '../types/jco';

export function filterProducts(
  products: ProductItem[],
  category: ProductCategory,
  searchQuery: string
): ProductItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return products.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.partCode.toLowerCase().includes(normalizedQuery) ||
      item.materialGrade.toLowerCase().includes(normalizedQuery) ||
      item.standardSpec.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function computeMandateMetrics(mandates: MandateRecord[]): MandateMetrics {
  const uniqueClientNames = new Set(
    mandates.map((m) => m.client.trim().toLowerCase()).filter(Boolean)
  );
  let completed = 0;
  let ongoing = 0;
  for (const item of mandates) {
    if (item.status === 'Completed') {
      completed += 1;
    } else if (item.status === 'Ongoing') {
      ongoing += 1;
    }
  }
  return {
    total: mandates.length,
    completed,
    ongoing,
    uniqueClients: uniqueClientNames.size,
  };
}

export interface MandateFilterCriteria {
  year: 'All' | 2025 | 2026;
  status: 'All' | MandateStatus;
  client: string;
  category: 'All' | MandateCategory;
  searchQuery: string;
}

export function filterMandates(
  mandates: MandateRecord[],
  criteria: MandateFilterCriteria
): MandateRecord[] {
  const query = criteria.searchQuery.trim().toLowerCase();
  return mandates.filter((m) => {
    if (criteria.year !== 'All' && m.year !== criteria.year) {
      return false;
    }
    if (criteria.status !== 'All' && m.status !== criteria.status) {
      return false;
    }
    if (criteria.client !== 'All' && m.client !== criteria.client) {
      return false;
    }
    if (criteria.category !== 'All' && m.category !== criteria.category) {
      return false;
    }
    if (!query) {
      return true;
    }
    return (
      m.client.toLowerCase().includes(query) ||
      m.description.toLowerCase().includes(query) ||
      m.category.toLowerCase().includes(query) ||
      m.id.toLowerCase().includes(query)
    );
  });
}

export function getRelatedMandatesForService(
  mandates: MandateRecord[],
  serviceId: string,
  limit = 4
): MandateRecord[] {
  const direct = mandates.filter((m) => m.relatedServiceIds.includes(serviceId));
  return direct.slice(0, limit);
}

export function upsertRfqItem(
  items: RfqLineItem[],
  entry: { itemId: string; partCode: string; itemName: string; unit: string; notes?: string },
  quantityToAdd = 1
): RfqLineItem[] {
  const safeQty = Math.max(1, Math.floor(quantityToAdd));
  const existing = items.find((item) => item.itemId === entry.itemId);
  if (existing) {
    return items.map((item) =>
      item.itemId === entry.itemId
        ? { ...item, quantity: item.quantity + safeQty }
        : item
    );
  }
  return [
    ...items,
    {
      itemId: entry.itemId,
      partCode: entry.partCode,
      itemName: entry.itemName,
      quantity: safeQty,
      unit: entry.unit,
      notes: entry.notes ?? '',
    },
  ];
}

export function updateRfqItemQuantity(
  items: RfqLineItem[],
  itemId: string,
  nextQuantity: number
): RfqLineItem[] {
  if (!Number.isFinite(nextQuantity) || nextQuantity < 1) {
    return items.filter((item) => item.itemId !== itemId);
  }
  const rounded = Math.floor(nextQuantity);
  return items.map((item) =>
    item.itemId === itemId ? { ...item, quantity: rounded } : item
  );
}

export function updateRfqItemNotes(
  items: RfqLineItem[],
  itemId: string,
  notes: string
): RfqLineItem[] {
  return items.map((item) =>
    item.itemId === itemId ? { ...item, notes } : item
  );
}

export function removeRfqItem(items: RfqLineItem[], itemId: string): RfqLineItem[] {
  return items.filter((item) => item.itemId !== itemId);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRfqForm(
  payload: RfqFormPayload,
  items: RfqLineItem[]
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.companyName.trim()) {
    errors.companyName = 'Company or organization name is required.';
  }
  if (!payload.contactName.trim()) {
    errors.contactName = 'Primary contact name is required.';
  }
  if (!payload.email.trim() || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Enter a valid corporate or work email address.';
  }
  if (payload.phone.trim().replace(/[^0-9+]/g, '').length < 7) {
    errors.phone = 'Enter a valid contact telephone number.';
  }
  if (!payload.deliveryState.trim()) {
    errors.deliveryState = 'Specify a delivery state or operational location in Nigeria.';
  }
  if (items.length === 0 && payload.projectScope.trim().length < 12) {
    errors.projectScope =
      'Add at least one catalogue item or describe your required scope (minimum 12 characters).';
  }

  return errors;
}

export function validateContactForm(payload: ContactFormPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!payload.organization.trim()) {
    errors.organization = 'Company or organization name is required.';
  }
  if (!payload.email.trim() || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (payload.phone.trim().replace(/[^0-9+]/g, '').length < 7) {
    errors.phone = 'Enter a valid telephone number.';
  }
  if (payload.message.trim().length < 15) {
    errors.message = 'Provide at least 15 characters describing your inquiry.';
  }

  return errors;
}

export function generateRfqReference(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const tail = String((now.getTime() % 9000) + 1000);
  return `JCO-RFQ-${y}${m}${d}-${tail}`;
}

export function getMediaPlaybackMode(options: {
  prefersReducedMotion: boolean;
  saveData: boolean;
  hasVideoError: boolean;
  isCompactMobile?: boolean;
}): 'video' | 'poster' {
  if (options.prefersReducedMotion || options.saveData || options.hasVideoError) {
    return 'poster';
  }
  if (options.isCompactMobile) {
    return 'poster';
  }
  return 'video';
}

const VALID_PAGE_SLUGS: PageSlug[] = [
  'home',
  'about',
  'services',
  'industries',
  'equipment',
  'mandates-qhse',
  'products',
  'projects',
  'careers',
  'contact',
  'rfq',
];

export function resolveAppRoute(
  pathname: string,
  hash: string,
  validServiceIds: string[] = []
): { page: PageSlug; serviceId: string | null } {
  const rawHash = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const rawPath = pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase();
  const candidate = rawPath || rawHash;

  if (!candidate) {
    return { page: 'home', serviceId: null };
  }

  if (candidate.startsWith('services/')) {
    const slug = candidate.slice('services/'.length);
    if (slug && (validServiceIds.length === 0 || validServiceIds.includes(slug))) {
      return { page: 'services', serviceId: slug };
    }
    return { page: 'services', serviceId: null };
  }

  // Legacy aliases redirect cleanly to merged Mandates & QHSE page
  if (candidate === 'mandate' || candidate === 'qhse' || candidate === 'mandates') {
    return { page: 'mandates-qhse', serviceId: null };
  }

  if (candidate === 'careers' && !FEATURES.careers) {
    return { page: 'home', serviceId: null };
  }

  if (VALID_PAGE_SLUGS.includes(candidate as PageSlug)) {
    return { page: candidate as PageSlug, serviceId: null };
  }

  return { page: 'home', serviceId: null };
}

const SERVICE_EQUIPMENT_IDS: Record<string, string[]> = {
  'procurement-supply': ['eq-industrial-pumps', 'eq-valves', 'eq-flanges-fittings', 'eq-pipelines'],
  'maintenance-support': ['eq-hydraulic-equipment', 'eq-valves', 'eq-mechanical-tools', 'eq-industrial-pumps'],
  'fabrication-installation': ['eq-welding-equipment', 'eq-mechanical-tools', 'eq-pipelines', 'eq-flanges-fittings'],
  'inspection-integrity': ['eq-inspection-instruments', 'eq-pipelines', 'eq-storage-tanks', 'eq-valves'],
  'cleaning-coating': ['eq-industrial-cleaning', 'eq-protective-coatings', 'eq-compressors', 'eq-storage-tanks'],
  'logistics-facility': ['eq-flanges-fittings', 'eq-valves', 'eq-industrial-pumps', 'eq-mechanical-tools'],
  'tank-turnaround-support': ['eq-industrial-cleaning', 'eq-storage-tanks', 'eq-industrial-pumps', 'eq-protective-coatings'],
};

const INDUSTRY_EQUIPMENT_IDS: Record<string, string[]> = {
  'oil-gas-operators': ['eq-pipelines', 'eq-valves', 'eq-inspection-instruments'],
  'oilfield-services-contractors': ['eq-hydraulic-equipment', 'eq-mechanical-tools', 'eq-welding-equipment'],
  'refineries-tank-farms': ['eq-storage-tanks', 'eq-flanges-fittings', 'eq-protective-coatings'],
  'power-generation-manufacturing': ['eq-industrial-pumps', 'eq-compressors', 'eq-valves'],
  'epc-project-management': ['eq-welding-equipment', 'eq-pipelines', 'eq-flanges-fittings'],
};

export function getEquipmentForService(
  equipmentItems: EquipmentCatalogItem[],
  serviceId: string
): EquipmentCatalogItem[] {
  const targetIds = SERVICE_EQUIPMENT_IDS[serviceId] ?? [];
  const matched = targetIds
    .map((id) => equipmentItems.find((eq) => eq.id === id))
    .filter((item): item is EquipmentCatalogItem => Boolean(item));
  return matched.length > 0 ? matched : equipmentItems.slice(0, 3);
}

export function getEquipmentForIndustry(
  equipmentItems: EquipmentCatalogItem[],
  industryId: string
): EquipmentCatalogItem[] {
  const targetIds = INDUSTRY_EQUIPMENT_IDS[industryId] ?? [];
  const matched = targetIds
    .map((id) => equipmentItems.find((eq) => eq.id === id))
    .filter((item): item is EquipmentCatalogItem => Boolean(item));
  return matched.length > 0 ? matched : equipmentItems.slice(0, 3);
}

export function interpolateStatValue(target: number, progress: number): number {
  const clamped = Math.max(0, Math.min(1, progress));
  // Cubic ease-out matching [0.22, 1, 0.36, 1] cadence
  const eased = 1 - Math.pow(1 - clamped, 3);
  return Math.round(target * eased);
}


