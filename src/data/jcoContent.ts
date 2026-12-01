import type {
  CareerRole,
  EquipmentCatalogItem,
  IndustryItem,
  PageSlug,
  ProductItem,
  ProjectCaseStudy,
  ServiceItem,
} from '../types/jco';

export const COMPANY_INFO = {
  legalName: 'JCO Oil and Gas Services Limited',
  shortName: 'JCO Oil & Gas',
  companyType: 'Private Company Limited by Shares',
  rcNumber: '1572769',
  incorporatedDate: '28 March 2019',
  status: 'Active',
  tagline: 'Engineering Integrity. Sustaining Industrial Operations.',
  country: 'Nigeria',
  officeLabel: 'Lagos Head Office & Coordination Desk',
  address: '5 Olatunji Street, off Ilaje, Bariga, Lagos, Nigeria',
  email: 'jcooilandgasservicesltd@gmail.com',
  phoneDisplay: '[PHONE NUMBER]',
  whatsappDisplay: '[PHONE NUMBER]',
  hours: 'Monday – Friday, 08:00 – 17:00 WAT',
  certificationsPlaceholder: '[CERTIFICATIONS: placeholder until supplied]',
  safetyStatsPlaceholders: [
    { label: 'Lost Time Injury (LTI) Target', value: '[0.00 LTI — Placeholder until supplied]' },
    { label: 'Pre-Mobilization PPE Audit', value: '[100% PPE — Placeholder until supplied]' },
    { label: 'Pre-Dispatch QA Check', value: '[100% Verified — Placeholder until supplied]' },
  ],
};

export const NAV_ITEMS: Array<{ slug: PageSlug; label: string }> = [
  { slug: 'home', label: 'Home' },
  { slug: 'about', label: 'About' },
  { slug: 'services', label: 'Services' },
  { slug: 'industries', label: 'Industries' },
  { slug: 'equipment', label: 'Equipment' },
  { slug: 'mandates-qhse', label: 'Mandates & QHSE' },
  { slug: 'contact', label: 'Contact' },
];

export const ABOUT_POSITIONING = {
  leadStatements: [
    'JCO Oil and Gas Services Limited is positioned as a Nigerian industrial services, procurement, equipment supply and general contracting company.',
    'JCO Oil and Gas Services Limited supports industrial and energy-sector operations through equipment procurement, technical supplies, maintenance support, fabrication, inspection and general contracting services.',
    'Its proposed market positioning is built around helping industrial businesses source essential materials, maintain operational assets and coordinate specialised project requirements.',
  ],
  infoPanels: [
    {
      id: 'corporate-profile',
      label: 'Corporate Registration & Identity',
      heading: 'Nigerian Registered Industrial Services & Contracting Company',
      summary:
        'Incorporated as a Private Company Limited by Shares in Nigeria (RC 1572769, incorporated 28 March 2019), operating from Bariga, Lagos across Nigeria’s energy and manufacturing corridors.',
      points: [
        'Legal Entity: JCO Oil and Gas Services Limited (Private Company Limited by Shares)',
        'Corporate Registration: RC 1572769 · Incorporated 28 March 2019 · Status: Active',
        'Headquarters & Coordination Desk: 5 Olatunji Street, off Ilaje, Bariga, Lagos, Nigeria',
        'Neutral Governance: Strict specification accuracy with zero fabricated claims or offices',
      ],
    },
    {
      id: 'sourcing-supply',
      label: 'Procurement & Equipment Supply',
      heading: 'Specification-Verified Material & Hardware Sourcing',
      summary:
        'Helping industrial businesses source pumps, valves, ANSI flanges, braided hoses, compressors, fittings, and turnaround spares with pre-dispatch dimensional and documentation checks.',
      points: [
        'Multi-line mechanical, piping, hydraulic, and rotating-equipment procurement',
        'Material traceability and pre-shipment dimensional verification',
        'Protective export timber crating, VCI corrosion wrapping, and coordinated delivery',
      ],
    },
    {
      id: 'asset-contracting',
      label: 'Asset Maintenance & Project Support',
      heading: 'Coordinating Maintenance, Fabrication, Inspection & Contracting',
      summary:
        'Supporting plant reliability through valve servicing, flange torqueing, structural fabrication, ultrasonic NDT inspection, storage tank cleaning, and protective coating coordination.',
      points: [
        'Preventive and turnaround maintenance support on manifolds and storage tanks',
        'Supervised structural fabrication, pipe spool fit-up, welding, and field installation',
        'Controlled Permit-to-Work (PTW), PPE, ATEX, and environmental containment discipline',
      ],
    },
  ],
};

export const PAGE_SEO_META: Record<PageSlug, { title: string; description: string }> = {
  home: {
    title: 'JCO Oil and Gas Services Limited | Procurement, Equipment Supply & Project Support',
    description:
      'Connecting industrial requirements with equipment, technical supplies and project support through reliable procurement and project solutions in Nigeria (RC 1572769).',
  },
  about: {
    title: 'About Us | JCO Oil and Gas Services Limited',
    description:
      'Nigerian industrial services, procurement, equipment supply and general contracting company (RC 1572769, Bariga, Lagos).',
  },
  services: {
    title: 'Our Services | JCO Oil and Gas Services Limited',
    description:
      'Seven integrated industrial services covering procurement, maintenance, fabrication, inspection, coating, logistics, and storage tank maintenance.',
  },
  industries: {
    title: 'Target Markets & Industries | JCO Oil and Gas Services Limited',
    description:
      'Serving oil and gas operators, oilfield contractors, refineries and tank farms, power generation and manufacturing, and EPC project management companies.',
  },
  equipment: {
    title: 'Equipment & Instruments Catalogue | JCO Oil and Gas Services Limited',
    description:
      'Photographed industrial pumps, valves, compressors, storage tanks, pipelines, flanges, fittings, hydraulic gear, mechanical tools, welding rigs, cleaning systems, coatings, and NDT instruments.',
  },
  'mandates-qhse': {
    title: 'Mandates & QHSE | JCO Oil and Gas Services Limited',
    description:
      'Delivered and ongoing project mandates alongside QHSE policy, PPE discipline, ATEX compliance, QA/QC, and environmental care.',
  },
  products: {
    title: 'Component Supply Catalogue | JCO Oil and Gas Services Limited',
    description:
      'Standardized stainless braided hoses, ANSI flanges, forged valves, process pumps, and maintenance spares for procurement enquiries.',
  },
  projects: {
    title: 'Projects & Case Studies | JCO Oil and Gas Services Limited',
    description:
      'Structured project execution scopes across procurement packages, tank & piping support, and protective coating.',
  },
  careers: {
    title: 'Careers & Technical Talent | JCO Oil and Gas Services Limited',
    description:
      'Technical procurement, mechanical inspection, coating, and engineering coordination roles in Nigeria.',
  },
  contact: {
    title: 'Contact & Corporate Desk | JCO Oil and Gas Services Limited',
    description:
      'Connect with JCO Oil and Gas Services Limited (RC 1572769), 5 Olatunji Street, Bariga, Lagos, Nigeria.',
  },
  rfq: {
    title: 'Procurement & Project Enquiries (RFQ) | JCO Oil and Gas Services Limited',
    description:
      'Submit itemized bills of materials and project support requirements directly to our Lagos procurement desk.',
  },
};

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Assess',
    detail: 'Technical specification intake, site survey, and bill-of-materials verification.',
  },
  {
    step: '02',
    title: 'Plan',
    detail: 'Vendor sourcing, work-pack sequencing, HSE permit review, and logistics scheduling.',
  },
  {
    step: '03',
    title: 'Execute',
    detail: 'Controlled procurement, supervised mechanical maintenance, fabrication, or coating.',
  },
  {
    step: '04',
    title: 'Inspect',
    detail: 'NDT thickness logging, coating DFT verification, pressure checks, and fit-up QA.',
  },
  {
    step: '05',
    title: 'Handover',
    detail: 'Structured documentation closeout, packing manifests, and operational sign-off.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'procurement-supply',
    index: '01',
    title: 'Procurement & Equipment Supply',
    oneLiner: 'OEM-aligned sourcing of valves, ANSI flanges, braided hoses, pumps, and spares.',
    summary:
      'Structured sourcing, vendor vetting, technical specification matching, and timely delivery of mechanical, piping, hydraulic, and rotating-equipment packages.',
    overview:
      'JCO manages end-to-end industrial procurement for operations teams requiring reliable valves, ANSI flanges, stainless braided hoses, pumps, and maintenance spares with verified material documentation.',
    capabilities: [
      'OEM-aligned sourcing for valves, flanges, hoses, couplings, and pumps',
      'Material traceability verification and pre-shipment documentation checks',
      'Consolidated multi-line order fulfillment for scheduled turnarounds',
    ],
    deliverables: 'Technical Submittals · Packing Lists · Material Traceability',
    equipmentList: ['Forged & Cast Valves', 'ASME B16.5 Flanges', 'Stainless Braided Hoses', 'B7 Stud Bolting'],
    standards: ['ASME B16.5 / B16.34 (Reference)', 'API 600 / 602 (Reference)', 'EN 10204 3.1 Traceability Check'],
    processSteps: [
      { step: '01', title: 'BOM Audit', detail: 'Verify part codes, pressure classes, and material grades.' },
      { step: '02', title: 'Vendor Sourcing', detail: 'Confirm stock availability and realistic freight timelines.' },
      { step: '03', title: 'Receiving QA', detail: 'Inspect threads, flange faces, and certificates upon arrival.' },
      { step: '04', title: 'Dispatch', detail: 'Crate, label, and deliver with signed manifest records.' },
    ],
    faqs: [
      {
        question: 'Can JCO consolidate mixed mechanical and piping line items into one shipment?',
        answer: 'Yes. We aggregate valves, flanges, gaskets, bolting, and hose assemblies into unified, crated maintenance packages.',
      },
      {
        question: 'How are specifications verified prior to dispatch?',
        answer: 'Each item is checked against purchase-order nominal sizes, pressure classes, and material markings before leaving staging.',
      },
    ],
    graphicVariant: 'mechanical',
    imageId: 'precisionComponents',
    mediaId: 'precisionComponents',
  },
  {
    id: 'maintenance-support',
    index: '02',
    title: 'Maintenance & Asset Support',
    oneLiner: 'Valve servicing, flange torque verification, purging support, and turnaround spares.',
    summary:
      'Preventive and corrective mechanical support designed to keep industrial manifolds, fluid transfer lines, and plant utility systems operating reliably.',
    overview:
      'Our mechanical support crews execute scheduled servicing of plant valves, gasket renewals, hydraulic bolt tensioning, nitrogen leak testing support, and hose replacements to minimize unplanned downtime.',
    capabilities: [
      'Valve servicing, gasket replacement, and controlled hydraulic flange torqueing',
      'Nitrogen purging, leak testing coordination, and hydraulic line replacement',
      'Spare parts kitting and scheduled preventive maintenance coordination',
    ],
    deliverables: 'Work Scope Logs · Torque & Leak Records · Parts Replacement Logs',
    equipmentList: ['Hydraulic Torque Wrenches', 'Bolt Tensioners', 'Digital Pressure Manifolds', 'Portable Pump Skids'],
    standards: ['Client Permit-to-Work Alignment', 'ASME PCC-1 Bolting Practice (Reference)'],
    processSteps: [
      { step: '01', title: 'Isolation Check', detail: 'Confirm permit-to-work and zero-energy isolation status.' },
      { step: '02', title: 'Mechanical Work', detail: 'Service valves, replace spiral-wound gaskets, and swap hoses.' },
      { step: '03', title: 'Torque & Test', detail: 'Apply controlled flange tightening and leak verification.' },
      { step: '04', title: 'Handover Log', detail: 'Record replaced parts and mechanical completion notes.' },
    ],
    faqs: [
      {
        question: 'Do you support scheduled plant shutdowns and turnarounds?',
        answer: 'Yes. We supply turnaround spares kits alongside supervised mechanical maintenance crews for planned windows.',
      },
    ],
    graphicVariant: 'turnaround',
    imageId: 'maintenanceCrewValves',
    mediaId: 'engineeringInspection',
  },
  {
    id: 'fabrication-installation',
    index: '03',
    title: 'Fabrication & Installation',
    oneLiner: 'Supervised structural frames, coiled tubing skids, pipe spool welding, and erection.',
    summary:
      'Coordinated structural steelwork, pipe spool preparation, skid assembly support, and field mechanical installation tailored to project engineering drawings.',
    overview:
      'Supervised fabrication and field installation crews build steel pipe supports, coiled tubing frames, spool sections, and equipment skids directly from approved isometric and structural drawings.',
    capabilities: [
      'Coiled tubing frames, pipe spool support bracketry, and structural steelwork',
      'On-site mechanical fitting, flange alignment, and certified rigging coordination',
      'Equipment mounting and utility tie-in support for industrial and marine facilities',
    ],
    deliverables: 'Fabrication Fit-Up · Installation Support · Punch-List Closeout',
    equipmentList: ['Industrial Welders & PPE', 'Certified Shackles & Slings', 'Pipe Beveling Tools', 'Optical Alignment Levels'],
    standards: ['ASME B31.3 Piping Practice (Reference)', 'AWS D1.1 Structural Fit-Up Guidelines (Reference)'],
    processSteps: [
      { step: '01', title: 'Drawing Review', detail: 'Supervisors verify isometric and structural drawings with crew.' },
      { step: '02', title: 'Pre-Fabrication', detail: 'Cut, bevel, fit-up flanges, and weld frames under supervision.' },
      { step: '03', title: 'Field Erection', detail: 'Rig, bolt, load-check, and align assemblies on plant skids.' },
      { step: '04', title: 'Walkdown', detail: 'Clear mechanical punch-list items for client sign-off.' },
    ],
    faqs: [
      {
        question: 'Are fabrication activities supervised on site?',
        answer: 'Yes. Senior engineering leads oversee fit-up dimensions, welding safety, and flange alignment throughout execution.',
      },
    ],
    graphicVariant: 'piping',
    imageId: 'fabWeldersPpe',
    mediaId: 'fabricationInstallation',
  },
  {
    id: 'inspection-integrity',
    index: '04',
    title: 'Inspection & Asset Integrity',
    oneLiner: 'Ultrasonic NDT, pull testing, leak checks, fire-alarm testing, and baseline surveys.',
    summary:
      'Systematic NDT, dimensional, and visual condition assessments of industrial piping, storage tanks, valves, gauges, and safety systems.',
    overview:
      'Structured pre-dispatch and field condition inspections identify wall thinning, corrosion, seal degradation, or safety-loop faults early—supporting confident integrity decisions.',
    capabilities: [
      'Ultrasonic thickness gauging (NDT), anchor pull testing, and leak checks',
      'Fire alarm system testing, gauge calibration checks, and receiving inspections',
      'Structured anomaly reporting to inform maintenance and turnaround planning',
    ],
    deliverables: 'NDT & Condition Surveys · Receiving Inspection Notes · Integrity Logs',
    equipmentList: ['Ultrasonic NDT Gauges', 'Pull Test Rigs', 'Smoke & Loop Testers', 'Calibration Manifolds'],
    standards: ['API 570 / 653 Visual Support (Reference)', 'Documented Condition Checklists'],
    processSteps: [
      { step: '01', title: 'Baseline Check', detail: 'Review asset tags, pressure ratings, and historical notes.' },
      { step: '02', title: 'Field Survey', detail: 'Conduct NDT thickness scans, visual checks, and pull tests.' },
      { step: '03', title: 'Measurement Log', detail: 'Record thickness, clearances, and calibrated observations.' },
      { step: '04', title: 'Report Issue', detail: 'Deliver prioritized findings for corrective closeout.' },
    ],
    faqs: [
      {
        question: 'Does JCO inspect procured equipment before site delivery?',
        answer: 'Yes. Pre-dispatch receiving inspections verify dimensional accuracy, flange facings, and packaging condition.',
      },
    ],
    graphicVariant: 'inspection',
    imageId: 'blackEngineersPpe',
    mediaId: 'engineeringInspection',
  },
  {
    id: 'cleaning-coating',
    index: '05',
    title: 'Industrial Cleaning & Protective Coating',
    oneLiner: 'Abrasive blasting, degreasing, multi-coat epoxy application, and DFT verification.',
    summary:
      'Controlled surface preparation, industrial degreasing, and protective anti-corrosion coating support for steel piping, tanks, and exposed structural assemblies.',
    overview:
      'Protecting coastal and plant steel assets from humid marine corrosion requires disciplined abrasive blasting, environmental containment, and multi-coat epoxy application.',
    capabilities: [
      'Abrasive sandblasting and mechanical surface prep prior to coating',
      'Multi-coat industrial primer and epoxy barrier systems for coastal environments',
      'Controlled industrial housekeeping and equipment decontamination support',
    ],
    deliverables: 'Surface Prep Checks · Coating DFT Logs · Containment Sign-Off',
    equipmentList: ['Abrasive Blast Pots', 'Airless Spray Units', 'DFT Coating Gauges', 'Diesel Air Compressors'],
    standards: ['SSPC / ISO 8501 Surface Prep (Reference)', 'Controlled Containment Practice'],
    processSteps: [
      { step: '01', title: 'Containment', detail: 'Mask adjacent valves/gauges and establish containment barriers.' },
      { step: '02', title: 'Blast & Clean', detail: 'Degrease and abrasive-clean steel substrates to profile.' },
      { step: '03', title: 'Coating Coats', detail: 'Apply primer and protective topcoats under humidity checks.' },
      { step: '04', title: 'DFT Check', detail: 'Verify dry film thickness and restore site housekeeping.' },
    ],
    faqs: [
      {
        question: 'How are nearby instruments protected during blasting or spray coating?',
        answer: 'Gauges, valve stems, and nameplates are masked prior to blasting or spraying, and work zones are contained.',
      },
    ],
    graphicVariant: 'coating',
    imageId: 'coatingTechniciansPpe',
    mediaId: 'protectiveCoating',
  },
  {
    id: 'logistics-facility',
    index: '06',
    title: 'Logistics & Facility Support',
    oneLiner: 'Export timber crating, VCI corrosion wrapping, warehouse staging, and haulage.',
    summary:
      'End-to-end industrial material handling, protective crating, staging, and coordinated overland or marine-corridor dispatch across Nigeria.',
    overview:
      'We ensure heavy pipes, forged valves, and sensitive instrumentation reach industrial yards and coastal staging bases undamaged, clearly labeled, and ready for immediate installation.',
    capabilities: [
      'Export-grade timber crating, VCI corrosion wrapping, and palletized staging',
      'Scheduled haulage coordination to industrial yards and marine logistics bases',
      'Inventory receiving, warehousing organization, and facility upkeep support',
    ],
    deliverables: 'Dispatch Manifests · Chain-of-Custody Notes · Staging Inventory',
    equipmentList: ['Industrial Forklifts', 'Export Timber Crating', 'VCI Corrosion Wraps', 'Pallet Staging Racks'],
    standards: ['Safe Material Handling Discipline', 'End-to-End Manifest Tracking'],
    processSteps: [
      { step: '01', title: 'Staging Intake', detail: 'Receive, tag, and rack materials by project code.' },
      { step: '02', title: 'Protective Pack', detail: 'Apply flange protectors, desiccant, and timber crating.' },
      { step: '03', title: 'Route Dispatch', detail: 'Coordinate haulage and marine-base delivery windows.' },
      { step: '04', title: 'POD Closeout', detail: 'Obtain signed proof of delivery and condition sign-off.' },
    ],
    faqs: [
      {
        question: 'Which regions in Nigeria can JCO coordinate deliveries to?',
        answer: 'We coordinate material staging and haulage from Lagos across major industrial and coastal corridors throughout Nigeria.',
      },
    ],
    graphicVariant: 'logistics',
    imageId: 'procurementWarehouse',
    mediaId: 'industrialLogistics',
  },
  {
    id: 'tank-turnaround-support',
    index: '07',
    title: 'Storage Tank Maintenance, Cleaning and Repair',
    oneLiner: 'Tank recalibration, internal desludging, structural plate repair, blasting/coating, and turnaround kits.',
    summary:
      'Dedicated storage tank maintenance, safe mechanical cleaning and desludging, exterior and roof repair support, recalibration, and turnaround readiness.',
    overview:
      'Terminal storage tanks and bulk process vessels require coordinated mechanical cleaning, safe desludging, shell/roof plate repair support, bund manifold valve servicing, protective coating, and strapping recalibration.',
    capabilities: [
      'Storage tank mechanical cleaning, desludging coordination, and confined-space ATEX ventilation',
      'Tank shell, roof, nozzle, and bund-wall manifold repair & flange replacement support',
      'Strapping recalibration, abrasive blasting, multi-coat epoxy coating, and turnaround spares kitting',
    ],
    deliverables: 'Cleaning & Desludging Logs · Repair & Recalibration Records · Turnaround Kits',
    equipmentList: ['AODD Desludging Pumps', 'Blast & Coating Units', 'ATEX Extractor Fans', 'Gas & Safety Gear'],
    standards: ['API 653 Maintenance Support (Reference)', 'Terminal Permit-to-Work Compliance'],
    processSteps: [
      { step: '01', title: 'Isolate & Ventilate', detail: 'Verify line blinding, gas testing, and ATEX confined-space airflow.' },
      { step: '02', title: 'Clean & Desludge', detail: 'Evacuate hydrocarbon residues safely using pneumatic AODD pumps.' },
      { step: '03', title: 'Repair & Coat', detail: 'Support steel repairs, manifold valve swaps, blasting, and epoxy coating.' },
      { step: '04', title: 'Recalibrate & Handover', detail: 'Complete strapping verification and deliver closeout QA logs.' },
    ],
    faqs: [
      {
        question: 'Does JCO claim to own refineries or storage terminals?',
        answer: 'No. JCO supports terminal and plant operators strictly through equipment supply, storage tank cleaning/repair support, protective coating, and turnaround services.',
      },
    ],
    graphicVariant: 'tank',
    imageId: 'storageTankFarm',
    mediaId: 'offshoreInfrastructure',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'oil-gas-operators',
    index: '01',
    title: 'Oil and Gas Operators',
    shortTag: 'Upstream Producing Fields & Marine Logistics',
    description:
      'Supporting upstream production fields, flowstations, and offshore marine corridors with certified isolation valves, high-pressure braided hoses, hydraulic bolting packages, and asset integrity inspections.',
    focusAreas: [
      'Marine Transfer Hoses & Camlocks',
      'Coiled Tubing & Structural Skids',
      'Ultrasonic NDT & Asset Integrity',
    ],
    imageId: 'offshoreMarine',
    sceneVariant: 'offshore',
  },
  {
    id: 'oilfield-services-contractors',
    index: '02',
    title: 'Oilfield Services and Engineering Contractors',
    shortTag: 'Field Operations, Testing & Mechanical Tooling',
    description:
      'Equipping field engineering and well-intervention contractors with calibrated hydraulic torque wrenches, nitrogen purging headers, mechanical tools, welding equipment, and responsive consumables replenishment.',
    focusAreas: [
      'Hydraulic Tensioning & Torque Tooling',
      'Nitrogen Purging & Leak Test Rigs',
      'Welding Equipment & Mechanical Spares',
    ],
    imageId: 'maintenanceCrewValves',
    sceneVariant: 'gaslng',
  },
  {
    id: 'refineries-tank-farms',
    index: '03',
    title: 'Refineries, Petrochemical Plants and Tank Farm Operators',
    shortTag: 'Process Units, Bulk Storage & Bund Manifolds',
    description:
      'Delivering ASME flanges, forged steel gate and ball valves, storage tank cleaning and recalibration support, abrasive blasting pots, airless protective coatings, and scheduled shutdown kitting.',
    focusAreas: [
      'Storage Tank Cleaning & Recalibration',
      'ASME Flanges, Valves & Process Pumps',
      'Protective Epoxy Coating & Blasting',
    ],
    imageId: 'refineryComplex',
    sceneVariant: 'refinery',
  },
  {
    id: 'power-generation-manufacturing',
    index: '04',
    title: 'Power Generation and Industrial Manufacturing Companies',
    shortTag: 'Thermal Plants, Utilities & Production Lines',
    description:
      'Supplying thermal stations and manufacturing plants with process centrifugal pumps, air compressors, check valves, flexible vibration-isolating metal hoses, fire-alarm loop testing, and spare parts.',
    focusAreas: [
      'Process & Cooling-Water Pumps',
      'Compressors & Utility Piping Hardware',
      'Preventive Valve & Safety Support',
    ],
    imageId: 'powerPlantDaylight',
    sceneVariant: 'power',
  },
  {
    id: 'epc-project-management',
    index: '05',
    title: 'EPC Contractors and Industrial Project Management Companies',
    shortTag: 'Construction, Installation & Procurement Packages',
    description:
      'Partnering with EPC and industrial project teams on consolidated multi-line hardware procurement, structural pipe spool fabrication, rigging coordination, export crating, and site installation support.',
    focusAreas: [
      'Consolidated BOM Hardware Sourcing',
      'Structural & Pipe Spool Fabrication',
      'Export Crating & Site Staging Logistics',
    ],
    imageId: 'epcEngineersSite',
    sceneVariant: 'industrial',
  },
];

export const EQUIPMENT_ITEMS: EquipmentCatalogItem[] = [
  {
    id: 'eq-industrial-pumps',
    code: 'EQ-01',
    name: 'Industrial Pumps (Centrifugal, Fuel Transfer & AODD)',
    category: 'Fluid Transfer & Pumping Systems',
    description:
      'Baseplate-mounted centrifugal process pumps, positive-displacement fuel transfer pumps, and ATEX-groundable air-operated double diaphragm (AODD) utility pumps used in tank desludging and chemical transfer.',
    specs: [
      'Process centrifugal & multi-stage utility pump skids',
      'ATEX-compliant pneumatic AODD pumps for tank desludging',
      'Self-priming fuel & condensate transfer packages',
    ],
    imageId: 'pipelinesPumpsSkid',
    diagramVariant: 'hydraulic',
    caption: 'Industrial centrifugal process pump skid, flanged manifold & suction/discharge gauges',
  },
  {
    id: 'eq-valves',
    code: 'EQ-02',
    name: 'Industrial Valves (Gate, Ball, Check & Isolation)',
    category: 'Flow Control & Pressure Isolation',
    description:
      'Forged and cast steel gate valves, trunnion full-bore ball valves, and dual-plate wafer check valves engineered for reliable shutoff across refinery headers, tank bund walls, and pipeline manifolds.',
    specs: [
      'API 600 / 602 Class 300–800 forged steel gate valves',
      'API 6D fire-safe trunnion & floating ball valves',
      'API 594 dual-plate check valves for pump discharge',
    ],
    imageId: 'precisionComponents',
    diagramVariant: 'valve',
    caption: 'Forged steel flanged gate valves, precision ANSI weld-neck flanges & stainless fittings',
  },
  {
    id: 'eq-compressors',
    code: 'EQ-03',
    name: 'Portable Diesel & Utility Air Compressors',
    category: 'Compressed Air & Surface Prep Utility',
    description:
      'High-CFM rotary screw portable diesel air compressors delivering dry, pressure-regulated utility air to drive abrasive sandblasting pots, pneumatic desludging pumps, and airless epoxy spray rigs.',
    specs: [
      'High-CFM rotary screw field air supply',
      'Integrated moisture separation & aftercoolers',
      'Pressurized air manifold & safety whip-check headers',
    ],
    imageId: 'coatingCompressor',
    diagramVariant: 'coating',
    caption: 'Portable diesel rotary screw air compressor paired with blast pot & airless spray rig',
  },
  {
    id: 'eq-storage-tanks',
    code: 'EQ-04',
    name: 'Storage Tank Maintenance & Recalibration Systems',
    category: 'Bulk Terminal & Vessel Infrastructure',
    description:
      'Cylindrical aboveground fuel and crude storage tank servicing setups covering strapping recalibration tools, desludging extraction manifolds, bund valve servicing, and external anti-corrosion maintenance.',
    specs: [
      'Vertical cylindrical storage tank strapping & gauging tools',
      'Bund-wall valve manifolds & roof drain isolation checks',
      'Confined-space ATEX ventilation & sludge recovery',
    ],
    imageId: 'storageTankFarm',
    diagramVariant: 'rigging',
    caption: 'Cylindrical industrial bulk storage tanks, spiral stairways & bunded piping',
  },
  {
    id: 'eq-pipelines',
    code: 'EQ-05',
    name: 'Process Pipelines, Braided Hoses & Manifold Headers',
    category: 'Piping Networks & Fluid Conduits',
    description:
      'API 5L / ASTM A106 seamless carbon and stainless line pipe, high-pressure pump discharge manifolds, and ISO 10380 double-braided 316L stainless flexible metal hoses for thermal and vibration isolation.',
    specs: [
      'Seamless line pipe (Schedule 40 / 80 / XS) with beveled ends',
      'ISO 10380 double-braided stainless flexible hoses',
      'Flanged pressure headers with pressure-hold manifolds',
    ],
    imageId: 'pipelinesPumpsSkid',
    diagramVariant: 'rigging',
    caption: 'Stainless steel manifold pipelines, pressure gauges & raised-face flanged joints',
  },
  {
    id: 'eq-flanges-fittings',
    code: 'EQ-06',
    name: 'ANSI Flanges, High-Pressure Fittings & Gaskets',
    category: 'Bolted Joint & Piping Hardware',
    description:
      'ASME B16.5 weld-neck and slip-on raised-face flanges, threaded and socket-weld stainless steel fittings, brass Type D camlock couplings, spiral-wound metallic gaskets, and ASTM A193 B7 stud bolting.',
    specs: [
      'ASME B16.5 Class 150–1500 weld-neck & blind flanges',
      'Stainless union/hex fittings & brass camlock couplings',
      'Spiral-wound gaskets & B7 / 2H heavy hex stud sets',
    ],
    imageId: 'precisionComponents',
    diagramVariant: 'bolting',
    caption: 'ANSI B16.5 weld-neck flanges, stainless threaded fittings & braided hose couplings',
  },
  {
    id: 'eq-hydraulic-equipment',
    code: 'EQ-07',
    name: 'Hydraulic Equipment (Bolt Tensioners, Torque Wrenches & Pumps)',
    category: 'Controlled Bolting & Hydraulic Power',
    description:
      'Calibrated hydraulic bolt tensioners, square-drive hydraulic torque wrenches, high-pressure SAE 100R15 spiral hoses, hydraulic hand pumps, and hydraulic flange spreaders for leak-free flange assembly.',
    specs: [
      'Hydraulic bolt tensioning heads & multi-stud manifolds',
      'Calibrated hydraulic torque wrenches & 6,000 PSI lines',
      'Hydraulic hand/air power packs & flange spreaders',
    ],
    imageId: 'hydraulicTooling',
    diagramVariant: 'hydraulic',
    caption: 'Hydraulic bolt tensioner, square-drive torque wrench, hand pump, braided hoses & camlocks',
  },
  {
    id: 'eq-mechanical-tools',
    code: 'EQ-08',
    name: 'Mechanical Tools & Orbital Pipe Beveling Gear',
    category: 'Workshop & Field Maintenance Tooling',
    description:
      'Precision mechanical maintenance kits including orbital pipe beveling machines, heavy-duty forged combination spanners, deep impact torque sockets, alignment pins, and hand torque wrenches.',
    specs: [
      'Orbital cold pipe cutting & weld-prep beveling tools',
      'Forged industrial combination spanners & impact sockets',
      'Optical flange alignment & fit-up calibration tools',
    ],
    imageId: 'weldingMechanicalTools',
    diagramVariant: 'bolting',
    caption: 'Orbital pipe beveling machine, forged combination spanners, impact sockets & pipe fittings',
  },
  {
    id: 'eq-welding-equipment',
    code: 'EQ-09',
    name: 'Industrial Welding Equipment & Fabrication Rigs',
    category: 'Structural & Pipe Spool Fabrication',
    description:
      'Heavy-duty industrial inverter arc welding machines, insulated copper ground/electrode leads, auto-darkening welding helmets, spool clamps, and certified shackles/slings for steel fabrication.',
    specs: [
      'High-duty-cycle 500A industrial arc & TIG welding machines',
      'Auto-darkening welding helmets, fire blankets & full PPE',
      'Pipe spool clamps, lifting lugs & certified alloy shackles',
    ],
    imageId: 'weldingMechanicalTools',
    diagramVariant: 'rigging',
    caption: 'Industrial inverter arc welding power source, copper leads, helmet & beveling tools',
  },
  {
    id: 'eq-industrial-cleaning',
    code: 'EQ-10',
    name: 'Industrial Cleaning & Abrasive Blasting Equipment',
    category: 'Surface Preparation & Desludging',
    description:
      'Pressurized abrasive sandblasting pots with dead-man shutoff valves, high-pressure industrial degreasing units, containment shrouds, and pneumatic desludging systems for tanks and pipe spools.',
    specs: [
      'Pressurized abrasive grit blasting pots & tungsten nozzles',
      'Industrial degreasing & vacuum sludge transfer hoses',
      'Dust containment barriers & respiratory air hoods',
    ],
    imageId: 'coatingCompressor',
    diagramVariant: 'coating',
    caption: 'Pressurized abrasive sandblasting pot, blast hose & portable compressor unit',
  },
  {
    id: 'eq-protective-coatings',
    code: 'EQ-11',
    name: 'Protective Coating Materials & Airless Epoxy Sprayers',
    category: 'Corrosion Protection Systems',
    description:
      'Marine and industrial zinc-rich epoxy primers, high-build barrier coatings, polyurethane UV topcoats, and high-ratio airless spray guns applied under controlled humidity and dry-film thickness checks.',
    specs: [
      'Two-pack zinc-rich primer & high-build epoxy barrier coats',
      'High-pressure airless epoxy spray pump assemblies',
      'DFT coating thickness verification & masking protection',
    ],
    imageId: 'coatingTechniciansPpe',
    diagramVariant: 'coating',
    caption: 'Technicians applying industrial protective epoxy barrier coating onto flanged pipework',
  },
  {
    id: 'eq-inspection-instruments',
    code: 'EQ-12',
    name: 'Inspection, NDT & Testing Instruments',
    category: 'Asset Integrity & Commissioning QA',
    description:
      'Ultrasonic NDT wall-thickness gauges, calibrated dual-gauge hydro/nitrogen leak-test manifolds, anchor pull-test load cells, ATEX confined-space gas & airflow fans, and fire-alarm smoke test canisters.',
    specs: [
      'Ultrasonic thickness NDT probes & calibration blocks',
      'Digital pressure-hold & nitrogen leak-test gauges',
      'ATEX extractor fans, pull-test rigs & smoke loop testers',
    ],
    imageId: 'ndtLiftingSafety',
    diagramVariant: 'ndt',
    caption: 'Ultrasonic NDT gauge kit, calibration pressure manifolds, ATEX blower, shackles & tester',
  },
];

export const QHSE_PILLARS = [
  {
    index: '01',
    title: 'Safety Policy & Permit-to-Work (PTW)',
    detail:
      'Every field crew operates strictly under client Permit-to-Work controls, pre-task Job Safety Analyses (JSA), toolbox talks, and zero-energy lock-out/tag-out verification before opening any line or entering confined zones.',
  },
  {
    index: '02',
    title: 'Task-Specific PPE & Hazardous-Area (ATEX) Discipline',
    detail:
      'Personnel deploy in certified flame-resistant coveralls, hard hats, impact eyewear, safety boots, harnesses, respiratory protection for blasting/coating, and ATEX-rated ventilation and gas monitoring in hydrocarbon zones.',
  },
  {
    index: '03',
    title: 'QA/QC & Material Traceability',
    detail:
      'All procured valves, ANSI flanges, braided hoses, and bolting undergo receiving verification of heat numbers, pressure ratings, flange facings, NDT/hydro records, and DFT coating logs prior to handover.',
  },
  {
    index: '04',
    title: 'Environmental Care & Containment',
    detail:
      'Abrasive blasting, degreasing, tank desludging, and epoxy spray coating enforce bunded containment, spill kits, filtered dust/fume extraction, and segregated hazardous waste disposal.',
  },
];

export const PRODUCT_CATALOG: ProductItem[] = [
  {
    id: 'prod-hose-316',
    partCode: 'JCO-HS-316L-01',
    name: 'Double-Braided Stainless Steel Flexible Hose Assembly',
    category: 'Hoses & Couplings',
    materialGrade: 'AISI 316L Core & Double Wire Braid',
    pressureRating: 'Up to 3,000 PSI (Size Dependent)',
    standardSpec: 'ISO 10380 / BS 6501 Construction',
    description:
      'High-flexibility corrugated stainless-steel transfer hose with crimped hex swivel couplings for vibration isolation and high-temperature fluid lines.',
    unit: 'Assembly',
    imageId: 'precisionComponents',
    mediaId: 'precisionComponents',
  },
  {
    id: 'prod-hose-hyd',
    partCode: 'JCO-HS-R15-02',
    name: 'Multi-Spiral High-Pressure Hydraulic Hose Line',
    category: 'Hoses & Couplings',
    materialGrade: 'Synthetic Elastomer / 4-Wire Spiral Steel',
    pressureRating: '6,000 PSI Working Pressure',
    standardSpec: 'SAE 100R15 / EN 856 R15',
    description:
      'Heavy-impulse hydraulic transfer line engineered for hydraulic bolt tensioners, torque wrenches, and pressure-testing manifolds.',
    unit: 'Length (m)',
    imageId: 'hydraulicTooling',
    mediaId: 'heroBraidedHose',
  },
  {
    id: 'prod-coup-qd',
    partCode: 'JCO-CP-QDC-03',
    name: 'Brass Type D Camlock & Stainless Quick-Disconnect Couplings',
    category: 'Hoses & Couplings',
    materialGrade: 'Forged Brass / AISI 316 Stainless Steel',
    pressureRating: 'Up to 5,000 PSI (QD) / Camlock Rated',
    standardSpec: 'A-A-59326 / ISO 7241-B Profile',
    description:
      'Positive-locking brass Type D camlock couplers and zero-spill poppet quick-connect fittings for fuel transfer and hydraulic rigs.',
    unit: 'Pair',
    imageId: 'hydraulicTooling',
    mediaId: 'precisionComponents',
  },
  {
    id: 'prod-valve-gate',
    partCode: 'JCO-VL-GT800-04',
    name: 'Forged Steel Flanged Gate Valve (Class 800 / Class 300)',
    category: 'Valves & Actuators',
    materialGrade: 'ASTM A105N Body / Trim 8 Stellite',
    pressureRating: 'ASME Class 300 – 800',
    standardSpec: 'API 602 / ASME B16.34',
    description:
      'Bolted-bonnet outside-screw-and-yoke forged gate valve for positive shutoff on process piping, manifold headers, and utility lines.',
    unit: 'Unit',
    imageId: 'precisionComponents',
    mediaId: 'precisionComponents',
  },
  {
    id: 'prod-valve-ball',
    partCode: 'JCO-VL-BL600-05',
    name: 'Trunnion-Mounted Full-Bore Ball Valve',
    category: 'Valves & Actuators',
    materialGrade: 'Carbon Steel A216 WCB / 316SS Trim',
    pressureRating: 'ASME Class 600',
    standardSpec: 'API 6D / Fire-Safe Design',
    description:
      'Quarter-turn pipeline isolation valve featuring double-block-and-bleed seating and anti-static stem assembly.',
    unit: 'Unit',
    imageId: 'pipelinesPumpsSkid',
    mediaId: 'pipelineMaintenance',
  },
  {
    id: 'prod-valve-check',
    partCode: 'JCO-VL-CK150-06',
    name: 'Dual-Plate Wafer Check Valve',
    category: 'Valves & Actuators',
    materialGrade: 'Duplex / Carbon Steel with SS Plates',
    pressureRating: 'ASME Class 150 – 300',
    standardSpec: 'API 594',
    description:
      'Compact non-return wafer check valve preventing backflow on pump discharge headers and cooling water distribution lines.',
    unit: 'Unit',
    imageId: 'precisionComponents',
    mediaId: 'precisionComponents',
  },
  {
    id: 'prod-flange-wn',
    partCode: 'JCO-FL-WN600-07',
    name: 'ANSI B16.5 Raised-Face Weld-Neck Flange',
    category: 'Pipes & Flanges',
    materialGrade: 'ASTM A105 / A350 LF2 / F316',
    pressureRating: 'ASME Class 150 / 300 / 600',
    standardSpec: 'ASME B16.5 / NACE MR0175',
    description:
      'Precision-bored weld-neck flanges with serrated raised faces for butt-welded high-integrity industrial piping joints.',
    unit: 'Piece',
    imageId: 'precisionComponents',
    mediaId: 'precisionComponents',
  },
  {
    id: 'prod-pipe-seamless',
    partCode: 'JCO-PP-API5L-08',
    name: 'Seamless Carbon Steel Line Pipe (Schedule 40 / 80)',
    category: 'Pipes & Flanges',
    materialGrade: 'API 5L Gr. B / ASTM A106 Gr. B',
    pressureRating: 'Schedule 40 / 80 / XS',
    standardSpec: 'API 5L PSL1 / ASME B36.10',
    description:
      'Beveled-end seamless industrial line pipe supplied in standard random lengths for plant piping fabrication and replacement spools.',
    unit: 'Length (6m)',
    imageId: 'procurementWarehouse',
    mediaId: 'industrialProcurement',
  },
  {
    id: 'prod-pump-cent',
    partCode: 'JCO-PM-OH2-09',
    name: 'Heavy-Duty Process Centrifugal & Fuel Transfer Pump Package',
    category: 'Pumps & Mechanical',
    materialGrade: 'Cast Steel / 316SS Impeller',
    pressureRating: 'Up to 25 Bar Discharge Head',
    standardSpec: 'ISO 5199 / API 610 Style',
    description:
      'Baseplate-mounted centrifugal and fuel transfer pumps supplied with mechanical cartridge seal and coupling guard.',
    unit: 'Package',
    imageId: 'hydraulicTooling',
    mediaId: 'fabricationInstallation',
  },
  {
    id: 'prod-pump-diaph',
    partCode: 'JCO-PM-AODD-10',
    name: 'Air-Operated Double Diaphragm Utility Pump',
    category: 'Pumps & Mechanical',
    materialGrade: 'Aluminum / 316SS Wetted Parts',
    pressureRating: '8.3 Bar Max Air Supply',
    standardSpec: 'ATEX-Rated Groundable Body',
    description:
      'Self-priming pneumatic transfer pump suited for tank desludging, sump dewatering, and chemical transfer operations.',
    unit: 'Unit',
    imageId: 'coatingCompressor',
    mediaId: 'industrialLogistics',
  },
  {
    id: 'prod-spare-gasket',
    partCode: 'JCO-SP-SWG-11',
    name: 'Spiral-Wound Metallic Flange Gasket Kit (Inner/Outer Ring)',
    category: 'Maintenance Spares',
    materialGrade: '316L Winding / Flexible Graphite Filler',
    pressureRating: 'ASME Class 150 – 1500',
    standardSpec: 'ASME B16.20',
    description:
      'High-recovery spiral-wound flange sealing gaskets engineered for thermal cycling and raised-face bolted joint integrity.',
    unit: 'Box (10)',
    imageId: 'pipelinesPumpsSkid',
    mediaId: 'pipelineMaintenance',
  },
  {
    id: 'prod-spare-stud',
    partCode: 'JCO-SP-B7-12',
    name: 'ASTM A193 B7 Stud Bolts & 2H Heavy Hex Nuts',
    category: 'Maintenance Spares',
    materialGrade: 'Alloy Steel B7 / PTFE or Zinc-Flake',
    pressureRating: 'High-Tensile Flange Bolting',
    standardSpec: 'ASME B18.2.2 / ASTM A194',
    description:
      'Full-thread alloy steel stud bolts paired with two heavy hex nuts for standard and offshore-coated flange assemblies.',
    unit: 'Set (20)',
    imageId: 'ndtLiftingSafety',
    mediaId: 'protectiveCoating',
  },
];

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'case-tank-recal',
    code: 'PRJ-01',
    title: 'OML 26 Storage Tank Recalibration & Terminal Support',
    category: 'Inspection & Coating',
    sector: 'Tank Farms & Terminals',
    locationPlaceholder: 'Nigeria Field Corridor',
    scopeSummary:
      'Dimensional strapping survey, volume calibration table updates, and bund manifold valve support for bulk crude storage.',
    challenge:
      'Synchronizing tank out-of-service windows with zero-leak manifold isolation and documented strapping checks.',
    execution:
      'Field engineers completed calibrated laser/strapping surveys and logged inspection sign-offs under full PTW discipline.',
    outcomePlaceholder: 'Completed (2026) — Verified calibration tables issued',
    imagePlaceholderLabel: 'Representative storage tank farm photograph',
    imageId: 'storageTankFarm',
    mediaId: 'offshoreInfrastructure',
  },
  {
    id: 'case-coiled-frame',
    code: 'PRJ-02',
    title: 'Platform Coiled Tubing Frame Fabrication & Load Verification',
    category: 'Fabrication',
    sector: 'Upstream & Offshore / Marine',
    locationPlaceholder: 'Lagos Fabrication Yard',
    scopeSummary:
      'Drawing-led structural welding, lifting pad-eye fit-up, pull testing, and protective marine epoxy coating.',
    challenge:
      'Holding tight lifting-frame squareness and weld integrity standards for offshore deck handling.',
    execution:
      'Fabricators in full PPE executed supervised multi-pass welding, NDT inspection, and pull-test verification.',
    outcomePlaceholder: 'Completed (2026) — Certified frame cleared for offshore deployment',
    imagePlaceholderLabel: 'Representative fabrication welders photograph',
    imageId: 'fabWeldersPpe',
    mediaId: 'mandateWelding',
  },
  {
    id: 'case-afam-purging',
    code: 'PRJ-03',
    title: 'Shell Afam Nitrogen Purging & Manifold Leak Test',
    category: 'Maintenance',
    sector: 'Gas & LNG / Power',
    locationPlaceholder: 'Rivers State, Nigeria',
    scopeSummary:
      'Controlled nitrogen inerting, pressure hold testing, and gasketed flange tightness verification across gas headers.',
    challenge:
      'Achieving leak-free header re-commissioning within a tight plant turnaround window.',
    execution:
      'Engineers deployed calibrated digital test manifolds, bolt tensioning gear, and documented pressure-hold charts.',
    outcomePlaceholder: 'Completed (2026) — Zero joint leaks recorded at test pressure',
    imagePlaceholderLabel: 'Representative engineering inspection photograph',
    imageId: 'blackEngineersPpe',
    mediaId: 'engineeringInspection',
  },
  {
    id: 'case-valve-package',
    code: 'PRJ-04',
    title: 'Multi-Class Valve, Flange & Braided Hose Supply Package',
    category: 'Procurement',
    sector: 'Refining & Petrochemicals',
    locationPlaceholder: 'Lagos Staging Hub',
    scopeSummary:
      'Consolidated sourcing, receiving inspection, and export-crated staging of forged gate valves, ANSI B16.5 flanges, and 316L braided hoses.',
    challenge:
      'Aligning multi-line material traceability and port logistics for urgent plant turnaround replenishment.',
    execution:
      'Executed dimensional verification, flange-face checks, and palletized kit staging sorted by manifold tag.',
    outcomePlaceholder: 'Completed (2026) — Full bill-of-materials delivered to schedule',
    imagePlaceholderLabel: 'Representative hardware & warehouse photograph',
    imageId: 'precisionComponents',
    mediaId: 'industrialProcurement',
  },
];

export const CAREERS_ROLES: CareerRole[] = [
  {
    id: 'role-procurement-eng',
    code: 'JCO-CAR-01',
    title: 'Technical Procurement Specialist (Mechanical & Piping)',
    department: 'Procurement & Supply Chain',
    location: 'Bariga, Lagos, Nigeria',
    type: 'Full-Time',
    summary:
      'Manage technical RFQs, vendor evaluations, and specification checks across valves, ANSI flanges, braided hoses, and rotating-equipment spares.',
    requirements: [
      'Experience interpreting piping bills of materials (ASME / API specs)',
      'Strong vendor coordination and lead-time tracking discipline',
      'Commitment to material traceability documentation',
    ],
  },
  {
    id: 'role-qa-inspector',
    code: 'JCO-CAR-02',
    title: 'Mechanical & NDT Inspection Coordinator',
    department: 'Engineering & Integrity',
    location: 'Nigeria (Field & Workshop)',
    type: 'Full-Time / Project',
    summary:
      'Execute ultrasonic NDT thickness scans, pressure/leak tests, protective coating thickness logging, and field manifold surveys.',
    requirements: [
      'Hands-on familiarity with valves, flanges, NDT gauges, and protective coatings',
      'Structured field reporting and safety-first mindset',
      'Willingness to support scheduled turnarounds and yard walkdowns',
    ],
  },
];
