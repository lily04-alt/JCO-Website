import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCT_CATALOG, SERVICES_LIST } from '../data/jcoContent';
import { MANDATES_REGISTRY } from '../data/mandates';
import {
  computeMandateMetrics,
  filterMandates,
  filterProducts,
  generateRfqReference,
  getEquipmentForIndustry,
  getEquipmentForService,
  getMediaPlaybackMode,
  getRelatedMandatesForService,
  removeRfqItem,
  resolveAppRoute,
  updateRfqItemQuantity,
  upsertRfqItem,
  validateContactForm,
  validateRfqForm,
} from './rfqLogic';

test('filterProducts filters by category and search query case-insensitively', () => {
  const valves = filterProducts(PRODUCT_CATALOG, 'Valves & Actuators', '');
  assert.ok(valves.length >= 2);
  assert.ok(valves.every((item) => item.category === 'Valves & Actuators'));

  const byCode = filterProducts(PRODUCT_CATALOG, 'All', 'JCO-HS-316L-01');
  assert.equal(byCode.length, 1);
  assert.equal(byCode[0]?.id, 'prod-hose-316');

  const none = filterProducts(PRODUCT_CATALOG, 'Pipes & Flanges', 'nonexistent-part');
  assert.equal(none.length, 0);
});

test('computeMandateMetrics dynamically calculates total, completed, ongoing, and unique clients', () => {
  const metrics = computeMandateMetrics(MANDATES_REGISTRY);
  assert.equal(metrics.total, 37);
  assert.equal(metrics.ongoing, 4);
  assert.equal(metrics.completed, 33);
  assert.ok(metrics.uniqueClients >= 8);
});

test('filterMandates filters accurately by year, status, client, category, and search query', () => {
  const ongoing2026 = filterMandates(MANDATES_REGISTRY, {
    year: 2026,
    status: 'Ongoing',
    client: 'All',
    category: 'All',
    searchQuery: '',
  });
  assert.equal(ongoing2026.length, 4);

  const year2025 = filterMandates(MANDATES_REGISTRY, {
    year: 2025,
    status: 'All',
    client: 'All',
    category: 'All',
    searchQuery: '',
  });
  assert.equal(year2025.length, 9);

  const shellPurging = filterMandates(MANDATES_REGISTRY, {
    year: 'All',
    status: 'Completed',
    client: 'Shell',
    category: 'All',
    searchQuery: 'nitrogen',
  });
  assert.equal(shellPurging.length, 1);
  assert.match(shellPurging[0]?.description ?? '', /Shell Afam nitrogen purging/i);
});

test('getRelatedMandatesForService retrieves matching mandates for service detail strips', () => {
  const fabMandates = getRelatedMandatesForService(MANDATES_REGISTRY, 'fabrication-installation');
  assert.ok(fabMandates.length >= 2);
  assert.ok(fabMandates.some((m) => m.description.includes('coiled tubing frame')));
});

test('upsertRfqItem adds new items and increments existing quantities', () => {
  const initial = upsertRfqItem(
    [],
    {
      itemId: 'prod-hose-316',
      partCode: 'JCO-HS-316L-01',
      itemName: 'Braided Hose',
      unit: 'Assembly',
    },
    2
  );
  assert.equal(initial.length, 1);
  assert.equal(initial[0]?.quantity, 2);

  const incremented = upsertRfqItem(
    initial,
    {
      itemId: 'prod-hose-316',
      partCode: 'JCO-HS-316L-01',
      itemName: 'Braided Hose',
      unit: 'Assembly',
    },
    3
  );
  assert.equal(incremented.length, 1);
  assert.equal(incremented[0]?.quantity, 5);
});

test('updateRfqItemQuantity and removeRfqItem manage basket cleanly', () => {
  const seeded = upsertRfqItem(
    [],
    {
      itemId: 'item-1',
      partCode: 'P-1',
      itemName: 'Gate Valve',
      unit: 'Unit',
    },
    4
  );
  const updated = updateRfqItemQuantity(seeded, 'item-1', 10);
  assert.equal(updated[0]?.quantity, 10);

  const zeroRemoves = updateRfqItemQuantity(updated, 'item-1', 0);
  assert.equal(zeroRemoves.length, 0);

  const removed = removeRfqItem(updated, 'item-1');
  assert.equal(removed.length, 0);
});

test('validateRfqForm catches missing fields and accepts complete RFQ payloads', () => {
  const emptyErrors = validateRfqForm(
    {
      companyName: '',
      contactName: '',
      email: 'invalid',
      phone: '123',
      deliveryState: '',
      urgency: 'Standard Schedule',
      projectScope: '',
    },
    []
  );
  assert.ok(emptyErrors.companyName);
  assert.ok(emptyErrors.contactName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.deliveryState);
  assert.ok(emptyErrors.projectScope);

  const validErrors = validateRfqForm(
    {
      companyName: 'Delta Marine Logistics Ltd',
      contactName: 'Chidi Okafor',
      email: 'chidi@deltamarine.example',
      phone: '+234 803 555 0192',
      deliveryState: 'Rivers State',
      urgency: 'Priority Mobilization',
      projectScope: 'Scheduled flange replacement package.',
    },
    [
      {
        itemId: 'prod-flange-wn',
        partCode: 'JCO-FL-WN600-07',
        itemName: 'ANSI B16.5 Flange',
        quantity: 12,
        unit: 'Piece',
        notes: 'Class 600',
      },
    ]
  );
  assert.deepEqual(validErrors, {});
});

test('validateContactForm validates inquiry fields accurately', () => {
  const bad = validateContactForm({
    fullName: '',
    organization: '',
    email: 'bad-email',
    phone: '12',
    department: 'General Corporate',
    message: 'Short',
  });
  assert.equal(Object.keys(bad).length, 5);

  const ok = validateContactForm({
    fullName: 'Amina Bello',
    organization: 'Coastal Energy Contractors',
    email: 'amina@coastal.example',
    phone: '+234 809 111 2233',
    department: 'Procurement & Tenders',
    message: 'Requesting vendor onboarding package for upcoming Q3 supply.',
  });
  assert.deepEqual(ok, {});
});

test('generateRfqReference formats deterministic dated reference string', () => {
  const ref = generateRfqReference(new Date('2026-11-29T12:00:00Z'));
  assert.match(ref, /^JCO-RFQ-20261129-\d{4}$/);
});

test('getMediaPlaybackMode respects reduced motion, saveData, errors, and compact mobile', () => {
  assert.equal(
    getMediaPlaybackMode({ prefersReducedMotion: true, saveData: false, hasVideoError: false }),
    'poster'
  );
  assert.equal(
    getMediaPlaybackMode({ prefersReducedMotion: false, saveData: true, hasVideoError: false }),
    'poster'
  );
  assert.equal(
    getMediaPlaybackMode({ prefersReducedMotion: false, saveData: false, hasVideoError: true }),
    'poster'
  );
  assert.equal(
    getMediaPlaybackMode({
      prefersReducedMotion: false,
      saveData: false,
      hasVideoError: false,
      isCompactMobile: true,
    }),
    'poster'
  );
  assert.equal(
    getMediaPlaybackMode({
      prefersReducedMotion: false,
      saveData: false,
      hasVideoError: false,
      isCompactMobile: false,
    }),
    'video'
  );
});

test('resolveAppRoute handles merged mandates-qhse, legacy aliases, gated careers, and service routes', () => {
  const serviceIds = SERVICES_LIST.map((s) => s.id);

  assert.deepEqual(resolveAppRoute('/', '', serviceIds), { page: 'home', serviceId: null });
  assert.deepEqual(resolveAppRoute('/equipment', '', serviceIds), {
    page: 'equipment',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/mandates-qhse', '', serviceIds), {
    page: 'mandates-qhse',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/mandate', '', serviceIds), {
    page: 'mandates-qhse',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/qhse', '', serviceIds), {
    page: 'mandates-qhse',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/careers', '', serviceIds), {
    page: 'home',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/', '#rfq', serviceIds), {
    page: 'rfq',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/services/fabrication-installation', '', serviceIds), {
    page: 'services',
    serviceId: 'fabrication-installation',
  });
  assert.deepEqual(resolveAppRoute('/services/cleaning-coating', '', serviceIds), {
    page: 'services',
    serviceId: 'cleaning-coating',
  });
  assert.deepEqual(resolveAppRoute('/services/unknown-service', '', serviceIds), {
    page: 'services',
    serviceId: null,
  });
  assert.deepEqual(resolveAppRoute('/nonexistent-route', '', serviceIds), {
    page: 'home',
    serviceId: null,
  });
});

test('getEquipmentForService and getEquipmentForIndustry map valid photographed equipment items', async () => {
  const { EQUIPMENT_ITEMS, INDUSTRIES_LIST } = await import('../data/jcoContent');
  assert.equal(SERVICES_LIST.length, 7);
  const serviceImageIds = new Set(SERVICES_LIST.map((s) => s.imageId));
  assert.equal(serviceImageIds.size, 7);

  assert.equal(INDUSTRIES_LIST.length, 5);
  const industryImageIds = new Set(INDUSTRIES_LIST.map((i) => i.imageId));
  assert.equal(industryImageIds.size, 5);

  assert.equal(EQUIPMENT_ITEMS.length, 12);
  assert.ok(EQUIPMENT_ITEMS.every((eq) => Boolean(eq.imageId && eq.description)));

  for (const srv of SERVICES_LIST) {
    const eqList = getEquipmentForService(EQUIPMENT_ITEMS, srv.id);
    assert.ok(eqList.length >= 3);
  }
  for (const ind of INDUSTRIES_LIST) {
    const eqList = getEquipmentForIndustry(EQUIPMENT_ITEMS, ind.id);
    assert.ok(eqList.length >= 3);
  }
});

test('interpolateStatValue eases cleanly from 0 to target within [0, 1]', async () => {
  const { interpolateStatValue } = await import('./rfqLogic');
  assert.equal(interpolateStatValue(250, 0), 0);
  assert.equal(interpolateStatValue(250, 1), 250);
  const mid = interpolateStatValue(250, 0.5);
  assert.ok(mid > 125 && mid < 250);
  assert.equal(interpolateStatValue(100, -0.5), 0);
  assert.equal(interpolateStatValue(100, 1.5), 100);
});


