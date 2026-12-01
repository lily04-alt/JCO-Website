import fabWeldersImg from '../assets/images/fab_welders_black_ppe_1796024328474.jpg';
import storageTankFarmImg from '../assets/images/storage_tank_farm_daylight_1796024327695.jpg';
import blackEngineersImg from '../assets/images/black_engineers_inspection_ppe_1796024328927.jpg';
import coatingTechniciansImg from '../assets/images/black_coating_technician_ppe_1796040653056.jpg';
import maintenanceCrewImg from '../assets/images/black_maintenance_crew_valves_1796040653692.jpg';
import epcEngineersImg from '../assets/images/black_epc_engineers_site_1796040654130.jpg';
import powerPlantImg from '../assets/images/power_plant_turbines_daylight_1796040654641.jpg';
import pipelinesPumpsImg from '../assets/images/industrial_pipelines_pumps_skid_1796040655719.jpg';
import weldingToolsImg from '../assets/images/welding_rig_mechanical_tools_1796040655789.jpg';
import hydraulicToolingImg from '../assets/images/hydraulic_tooling_equipment_1796024328823.jpg';
import coatingCompressorImg from '../assets/images/coating_compressor_equipment_1796024330120.jpg';
import ndtLiftingSafetyImg from '../assets/images/ndt_lifting_safety_equipment_1796024330610.jpg';
import procurementWarehouseImg from '../assets/images/jco_industrial_procurement_1795997536240.jpg';
import precisionComponentsImg from '../assets/images/jco_precision_components_1795997537695.jpg';
import offshoreMarineImg from '../assets/images/jco_offshore_infrastructure_1795997534221.jpg';
import type { ImageAssetEntry, ImageAssetId } from '../types/jco';

export const IMAGES: Record<ImageAssetId, ImageAssetEntry> = {
  refineryComplex: {
    id: 'refineryComplex',
    src: '/assets/aistudio/image_8fe207e3.png',
    alt: 'Panoramic daylight oil and gas refinery complex featuring distillation columns, storage tanks, and overhead metallic pipeline racks',
    caption: 'Illustrative industrial refinery & processing environment',
    slotHint: 'Primary refinery and processing facility panorama',
    objectPosition: 'center center',
  },
  fabWeldersPpe: {
    id: 'fabWeldersPpe',
    src: fabWeldersImg,
    alt: 'Two Black African fabrication technicians in full PPE welding heavy flanged pipe spools in a sunlit engineering yard',
    caption: 'Representative image — Structural & pipe spool fabrication welding under engineering supervision',
    slotHint: 'Upload JCO fabrication & pipe spool welding photography',
    objectPosition: 'center 35%',
  },
  storageTankFarm: {
    id: 'storageTankFarm',
    src: storageTankFarmImg,
    alt: 'Cylindrical industrial bulk storage tanks with spiral stairways, concrete bund walls, and manifold piping in bright daylight',
    caption: 'Representative image — Storage tank recalibration, desludging & terminal maintenance corridor',
    slotHint: 'Upload JCO storage tank maintenance, cleaning & repair photography',
    objectPosition: 'center center',
  },
  blackEngineersPpe: {
    id: 'blackEngineersPpe',
    src: blackEngineersImg,
    alt: 'Black African engineering inspectors in navy coveralls, white hard hats, safety glasses, and gloves checking pressure gauges on a test manifold',
    caption: 'Representative image — NDT inspection, pressure gauge calibration & integrity verification crew',
    slotHint: 'Upload JCO field engineering inspection or NDT testing photography',
    objectPosition: 'center 25%',
  },
  coatingTechniciansPpe: {
    id: 'coatingTechniciansPpe',
    src: coatingTechniciansImg,
    alt: 'Two Black African industrial coating technicians in full PPE, respirators, goggles, and hard hats applying protective epoxy coating onto flanged pipework',
    caption: 'Representative image — Surface preparation & multi-coat protective epoxy application',
    slotHint: 'Upload JCO abrasive blasting & industrial protective coating photography',
    objectPosition: 'center 25%',
  },
  maintenanceCrewValves: {
    id: 'maintenanceCrewValves',
    src: maintenanceCrewImg,
    alt: 'Black African mechanical maintenance engineers in full PPE operating a hydraulic torque wrench on flanged steel pipeline isolation valves',
    caption: 'Representative image — Valve servicing, flange torque verification & turnaround maintenance',
    slotHint: 'Upload JCO plant valve servicing & mechanical maintenance photography',
    objectPosition: 'center 25%',
  },
  epcEngineersSite: {
    id: 'epcEngineersSite',
    src: epcEngineersImg,
    alt: 'Three Black African project engineers and procurement leads wearing hard hats and navy coveralls reviewing technical blueprints beside steel pipe racks',
    caption: 'Representative image — EPC project coordination, technical procurement & engineering support',
    slotHint: 'Upload JCO project supervision & technical engineering leadership photography',
    objectPosition: 'center 25%',
  },
  powerPlantDaylight: {
    id: 'powerPlantDaylight',
    src: powerPlantImg,
    alt: 'Daylight thermal power generation facility and heavy industrial manufacturing hall with turbine enclosures, electric motors, and stainless instrumentation manifolds',
    caption: 'Representative image — Power generation & industrial manufacturing operations',
    slotHint: 'Upload power generation or industrial plant client environment photography',
    objectPosition: 'center center',
  },
  pipelinesPumpsSkid: {
    id: 'pipelinesPumpsSkid',
    src: pipelinesPumpsImg,
    alt: 'Heavy-duty centrifugal process pump skid connected to high-pressure stainless steel manifold pipelines, raised-face ANSI flanges, bolted gate valves, and pressure gauges',
    caption: 'Representative equipment image — Process centrifugal pumps, flanged pipelines & manifold gauges',
    slotHint: 'Upload JCO supplied process pump skid or pipeline manifold photo',
    objectPosition: 'center center',
  },
  weldingMechanicalTools: {
    id: 'weldingMechanicalTools',
    src: weldingToolsImg,
    alt: 'Industrial arc welding power machine with copper leads, welding helmet, orbital pipe beveling tool, forged combination spanners, torque sockets, and stainless pipe fittings',
    caption: 'Representative equipment image — Industrial welding rig, pipe beveler, spanners & fittings',
    slotHint: 'Upload JCO workshop welding machines & mechanical maintenance tools photo',
    objectPosition: 'center center',
  },
  hydraulicTooling: {
    id: 'hydraulicTooling',
    src: hydraulicToolingImg,
    alt: 'Hydraulic bolt tensioner, square-drive torque wrench, high-pressure braided hydraulic hoses, hand pump, brass camlock couplings, and fluid transfer pump',
    caption: 'Representative equipment image — Hydraulic bolt tensioners, torque wrenches, camlocks & hoses',
    slotHint: 'Upload JCO hydraulic bolt tensioning & fluid transfer kit photo',
    objectPosition: 'center center',
  },
  coatingCompressor: {
    id: 'coatingCompressor',
    src: coatingCompressorImg,
    alt: 'Pressurized abrasive sandblasting pot, airless epoxy coating spray pump, and portable diesel rotary screw air compressor',
    caption: 'Representative equipment image — Abrasive blast pot, airless spray unit & rotary screw air compressor',
    slotHint: 'Upload JCO compressors, blasting pots & coating equipment photo',
    objectPosition: 'center center',
  },
  ndtLiftingSafety: {
    id: 'ndtLiftingSafety',
    src: ndtLiftingSafetyImg,
    alt: 'Ultrasonic NDT wall-thickness gauge kit, digital pressure calibration gauges, portable ATEX extractor blower fan, alloy shackles with sling, and smoke test canister',
    caption: 'Representative equipment image — Ultrasonic NDT kit, calibration gauges, ATEX blower & rigging gear',
    slotHint: 'Upload JCO NDT instruments, gas/smoke testers & rigging gear photo',
    objectPosition: 'center center',
  },
  precisionComponents: {
    id: 'precisionComponents',
    src: precisionComponentsImg,
    alt: 'Machined ANSI B16.5 weld-neck raised-face flanges, forged Class 800 steel gate valve, stainless fittings, and double-braided flexible metal hoses',
    caption: 'Representative hardware image — ANSI flanges, forged steel valves, fittings & braided metal hoses',
    slotHint: 'Upload JCO stocked valves, ANSI flanges & stainless braided hoses photo',
    objectPosition: 'center center',
  },
  procurementWarehouse: {
    id: 'procurementWarehouse',
    src: procurementWarehouseImg,
    alt: 'Organized industrial procurement warehouse stocked with seamless line pipes, flanged gate valves, timber export crates, and Black forklift operator staging dispatch',
    caption: 'Representative image — Industrial warehouse staging, export timber crating & material logistics',
    slotHint: 'Upload JCO Bariga/Lagos staging warehouse & dispatch logistics photo',
    objectPosition: 'center center',
  },
  offshoreMarine: {
    id: 'offshoreMarine',
    src: offshoreMarineImg,
    alt: 'Offshore production platforms and marine platform supply vessel supporting coastal oil and gas operations',
    caption: 'Representative image — Offshore & upstream oil and gas production facilities',
    slotHint: 'Upload upstream oil and gas operator logistics corridor photography',
    objectPosition: 'center center',
  },
};
