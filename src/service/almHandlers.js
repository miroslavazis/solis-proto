/**
 * Copyright IBM Corp. 2025
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * Fake ALM (Asset Lifecycle Management) backend database.
 * Populated from CSV data for a carbon bicycle frame manufacturing operation.
 * Tables: locations, assembly_lines, assets, technicians, suppliers, parts,
 *         inventory, asset_part_map, work_orders, work_order_parts
 */

// ─── Raw Data ─────────────────────────────────────────────────────────────────

const locations = [
  { location_id: 'LOC-001', location_name: 'Taichung City, Taiwan', region: 'APAC', country: 'Taiwan', timezone: 'Asia/Taipei' },
  { location_id: 'LOC-002', location_name: 'Boulder, Colorado', region: 'North America', country: 'United States', timezone: 'America/Denver' },
  { location_id: 'LOC-003', location_name: 'Austin, TX', region: 'North America', country: 'United States', timezone: 'America/Chicago' },
];

const assemblyLines = [
  { line_id: 'LINE-001', location_id: 'LOC-001', line_code: 'TC-L1', line_name: 'Road Frame Layup', process_stage: 'Layup' },
  { line_id: 'LINE-002', location_id: 'LOC-001', line_code: 'TC-L2', line_name: 'MTB Frame Layup', process_stage: 'Layup' },
  { line_id: 'LINE-003', location_id: 'LOC-001', line_code: 'TC-L3', line_name: 'Cure, Finish & QC', process_stage: 'Finish/QC' },
  { line_id: 'LINE-004', location_id: 'LOC-002', line_code: 'BO-L1', line_name: 'Prototype Development', process_stage: 'Prototype' },
  { line_id: 'LINE-005', location_id: 'LOC-002', line_code: 'BO-L2', line_name: 'Small-Batch Production', process_stage: 'Production' },
  { line_id: 'LINE-006', location_id: 'LOC-002', line_code: 'BO-L3', line_name: 'Paint, Test & Validation', process_stage: 'Validation' },
  { line_id: 'LINE-007', location_id: 'LOC-003', line_code: 'AT-L1', line_name: 'Layup Cell A', process_stage: 'Layup' },
  { line_id: 'LINE-008', location_id: 'LOC-003', line_code: 'AT-L2', line_name: 'Layup Cell B', process_stage: 'Layup' },
  { line_id: 'LINE-009', location_id: 'LOC-003', line_code: 'AT-L3', line_name: 'Bond, Finish & QC', process_stage: 'Finish/QC' },
];

const assets = [
  { asset_id: 'AST-001', asset_name: 'Prepreg Freezer TC-01', asset_description: '-18C cold storage for aerospace-grade prepreg rolls and kitted frame plies', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-110', serial_no: 'CFZ00120230001', commission_date: '2022-02-01', criticality: 'Low' },
  { asset_id: 'AST-002', asset_name: 'CNC Ply Cutter TC-01', asset_description: 'CNC oscillating knife cutter for precision ply nesting and cutting from digital patterns', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'VectorCut', model: 'VC-120', serial_no: 'VC00120240002', commission_date: '2022-02-18', criticality: 'High' },
  { asset_id: 'AST-003', asset_name: 'Laser Ply Projection Station TC-01', asset_description: 'Laser projection system for ply placement guidance during layup', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'LumaGuide', model: 'LG-130', serial_no: 'LG00120250003', commission_date: '2022-03-07', criticality: 'Low' },
  { asset_id: 'AST-004', asset_name: 'Layup Workstation TC-01', asset_description: 'Ergonomic layup table with heated top, barcode verification, and tool shadow board', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'LayForm', model: 'LW-140', serial_no: 'LW00120220004', commission_date: '2022-03-24', criticality: 'Low' },
  { asset_id: 'AST-005', asset_name: 'Vacuum Debulk Station TC-01', asset_description: 'Vacuum debulk chamber used to compact laminate stacks between layup stages', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'VacuComp', model: 'VD-150', serial_no: 'VD00120230005', commission_date: '2022-04-10', criticality: 'Low' },
  { asset_id: 'AST-006', asset_name: 'Bladder Molding Press TC-01', asset_description: 'Hydraulic clamping press for bladder-molded carbon front triangles', location_id: 'LOC-001', line_id: 'LINE-001', status: 'Green', manufacturer: 'HydroMold', model: 'HM-160', serial_no: 'HM00120240006', commission_date: '2022-04-27', criticality: 'High' },
  { asset_id: 'AST-007', asset_name: 'Prepreg Freezer TC-02', asset_description: 'Secondary prepreg freezer supporting MTB frame layup kits and short-term WIP storage', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-170', serial_no: 'CFZ00120250007', commission_date: '2022-05-14', criticality: 'Low' },
  { asset_id: 'AST-008', asset_name: 'CNC Ply Cutter TC-02', asset_description: 'High-throughput CNC ply cutting table serving MTB and gravel frame schedules', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Yellow', manufacturer: 'VectorCut', model: 'VC-180', serial_no: 'VC00120220008', commission_date: '2022-05-31', criticality: 'High' },
  { asset_id: 'AST-009', asset_name: 'Laser Ply Projection Station TC-02', asset_description: 'Laser-guided ply projection station for complex layup sequences', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Green', manufacturer: 'LumaGuide', model: 'LG-100', serial_no: 'LG00120230009', commission_date: '2022-06-17', criticality: 'Low' },
  { asset_id: 'AST-010', asset_name: 'Layup Workstation TC-02', asset_description: 'Layup bench with kit scanning, work instructions, and tack-surface controls', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Green', manufacturer: 'LayForm', model: 'LW-110', serial_no: 'LW00120240010', commission_date: '2022-07-04', criticality: 'Low' },
  { asset_id: 'AST-011', asset_name: 'Vacuum Debulk Station TC-02', asset_description: 'Debulk chamber used after critical layup stack-ups to reduce trapped air', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Green', manufacturer: 'VacuComp', model: 'VD-120', serial_no: 'VD00120250011', commission_date: '2022-07-21', criticality: 'Low' },
  { asset_id: 'AST-012', asset_name: 'Bladder Molding Press TC-02', asset_description: 'Hydraulic molding press for full-suspension front triangle and rear triangle tools', location_id: 'LOC-001', line_id: 'LINE-002', status: 'Green', manufacturer: 'HydroMold', model: 'HM-130', serial_no: 'HM00120220012', commission_date: '2022-08-07', criticality: 'High' },
  { asset_id: 'AST-013', asset_name: 'Autoclave TC-01', asset_description: 'Large autoclave for pressure-and-heat cure of molded carbon frame sections', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Green', manufacturer: 'AeroClave', model: 'AC-140', serial_no: 'AC00120230013', commission_date: '2022-08-24', criticality: 'High' },
  { asset_id: 'AST-014', asset_name: 'Trim Router Cell TC-01', asset_description: '5-axis trim router cell for flash removal, edge trim, and port openings', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Red', manufacturer: 'CarbonTrim', model: 'CR-150', serial_no: 'CR00120240014', commission_date: '2022-09-10', criticality: 'High' },
  { asset_id: 'AST-015', asset_name: 'Drill & Ream Cell TC-01', asset_description: 'Precision machining cell for bottom bracket, head tube, and mounting features', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Green', manufacturer: 'Precision Bore Tech', model: 'PB-160', serial_no: 'PB00120250015', commission_date: '2022-09-27', criticality: 'Low' },
  { asset_id: 'AST-016', asset_name: 'Ultrasonic NDT Scanner TC-01', asset_description: 'Automated ultrasonic inspection station for void, delamination, and bond defect detection', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Yellow', manufacturer: 'SonicInspect', model: 'SI-170', serial_no: 'SI00120220016', commission_date: '2022-10-14', criticality: 'Medium' },
  { asset_id: 'AST-017', asset_name: 'CMM QC Station TC-01', asset_description: 'Coordinate measuring machine for frame geometry, datum, and tolerance checks', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Green', manufacturer: 'Metrix', model: 'MX-180', serial_no: 'MX00120230017', commission_date: '2022-10-31', criticality: 'Medium' },
  { asset_id: 'AST-018', asset_name: 'Bond Dispensing Robot TC-01', asset_description: 'Meter-mix dispensing robot for dropouts, inserts, and bonded hardware operations', location_id: 'LOC-001', line_id: 'LINE-003', status: 'Green', manufacturer: 'BondFlow', model: 'BF-100', serial_no: 'BF00120240018', commission_date: '2022-11-17', criticality: 'Low' },
  { asset_id: 'AST-019', asset_name: 'Prepreg Freezer BO-01', asset_description: 'Prototype freezer for short-run layup kits and development laminates', location_id: 'LOC-002', line_id: 'LINE-004', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-110', serial_no: 'CFZ00220250019', commission_date: '2022-12-04', criticality: 'Low' },
  { asset_id: 'AST-020', asset_name: 'CNC Ply Cutter BO-01', asset_description: 'Prototype CNC cutter for engineering sample plies and low-volume changes', location_id: 'LOC-002', line_id: 'LINE-004', status: 'Green', manufacturer: 'VectorCut', model: 'VC-120', serial_no: 'VC00220220020', commission_date: '2022-12-21', criticality: 'High' },
  { asset_id: 'AST-021', asset_name: 'Layup Workstation BO-01', asset_description: 'Flexible prototype layup cell with rapid work instruction updates', location_id: 'LOC-002', line_id: 'LINE-004', status: 'Green', manufacturer: 'LayForm', model: 'LW-130', serial_no: 'LW00220230021', commission_date: '2023-01-07', criticality: 'Low' },
  { asset_id: 'AST-022', asset_name: 'Autoclave BO-01', asset_description: 'Mid-size autoclave used for prototypes, validation builds, and process trials', location_id: 'LOC-002', line_id: 'LINE-004', status: 'Green', manufacturer: 'AeroClave', model: 'AC-140', serial_no: 'AC00220240022', commission_date: '2023-01-24', criticality: 'High' },
  { asset_id: 'AST-023', asset_name: 'CT/Ultrasonic Validation Cell BO-01', asset_description: 'Advanced validation cell combining scan fixtures for engineering root-cause work', location_id: 'LOC-002', line_id: 'LINE-004', status: 'Green', manufacturer: 'SonicInspect', model: 'SI-150', serial_no: 'SI00220250023', commission_date: '2023-02-10', criticality: 'Low' },
  { asset_id: 'AST-024', asset_name: 'Prepreg Freezer BO-02', asset_description: 'Small-batch production freezer serving pilot and custom frame orders', location_id: 'LOC-002', line_id: 'LINE-005', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-160', serial_no: 'CFZ00220220024', commission_date: '2023-02-27', criticality: 'Low' },
  { asset_id: 'AST-025', asset_name: 'Laser Ply Projection Station BO-02', asset_description: 'Projection station for small-batch layup and engineering change rollouts', location_id: 'LOC-002', line_id: 'LINE-005', status: 'Green', manufacturer: 'LumaGuide', model: 'LG-170', serial_no: 'LG00220230025', commission_date: '2023-03-16', criticality: 'Low' },
  { asset_id: 'AST-026', asset_name: 'Layup Workstation BO-02', asset_description: 'Small-batch layup bench for custom geometries and rider-specific builds', location_id: 'LOC-002', line_id: 'LINE-005', status: 'Green', manufacturer: 'LayForm', model: 'LW-180', serial_no: 'LW00220240026', commission_date: '2023-04-02', criticality: 'Low' },
  { asset_id: 'AST-027', asset_name: 'Vacuum Debulk Station BO-02', asset_description: 'Compact debulk chamber supporting prototype and small-batch layup flow', location_id: 'LOC-002', line_id: 'LINE-005', status: 'Yellow', manufacturer: 'VacuComp', model: 'VD-100', serial_no: 'VD00220250027', commission_date: '2023-04-19', criticality: 'Low' },
  { asset_id: 'AST-028', asset_name: 'Bladder Molding Press BO-02', asset_description: 'Small-batch molding press for limited-run race and custom frame tools', location_id: 'LOC-002', line_id: 'LINE-005', status: 'Green', manufacturer: 'HydroMold', model: 'HM-110', serial_no: 'HM00220220028', commission_date: '2023-05-06', criticality: 'High' },
  { asset_id: 'AST-029', asset_name: 'Paint Booth BO-01', asset_description: 'Downdraft paint booth for primer, topcoat, and clear on premium framesets', location_id: 'LOC-002', line_id: 'LINE-006', status: 'Green', manufacturer: 'FinishSafe', model: 'FS-120', serial_no: 'FS00220230029', commission_date: '2023-05-23', criticality: 'Low' },
  { asset_id: 'AST-030', asset_name: 'Cure Oven BO-01', asset_description: 'Cure oven for paint bake, adhesive post-cure, and finish-process thermal cycles', location_id: 'LOC-002', line_id: 'LINE-006', status: 'Green', manufacturer: 'HeatCycle', model: 'HC-130', serial_no: 'HC00220240030', commission_date: '2023-06-09', criticality: 'Low' },
  { asset_id: 'AST-031', asset_name: 'Environmental Test Chamber BO-01', asset_description: 'Thermal and humidity chamber for finish durability and bonded-joint validation', location_id: 'LOC-002', line_id: 'LINE-006', status: 'Yellow', manufacturer: 'EnviroTest', model: 'ET-140', serial_no: 'ET00220250031', commission_date: '2023-06-26', criticality: 'Low' },
  { asset_id: 'AST-032', asset_name: 'CMM QC Station BO-01', asset_description: 'Metrology station for prototype and low-volume production inspection', location_id: 'LOC-002', line_id: 'LINE-006', status: 'Green', manufacturer: 'Metrix', model: 'MX-150', serial_no: 'MX00220220032', commission_date: '2023-07-13', criticality: 'Medium' },
  { asset_id: 'AST-033', asset_name: 'Dust Collection System BO-01', asset_description: 'Central dust collection unit for trim, sanding, and carbon particulate capture', location_id: 'LOC-002', line_id: 'LINE-006', status: 'Green', manufacturer: 'CleanAir', model: 'CA-160', serial_no: 'CA00220230033', commission_date: '2023-07-30', criticality: 'Low' },
  { asset_id: 'AST-034', asset_name: 'Prepreg Freezer AT-01', asset_description: 'Primary freezer for Austin layup cell A prepreg inventory and kitted plies', location_id: 'LOC-003', line_id: 'LINE-007', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-170', serial_no: 'CFZ00320240034', commission_date: '2023-08-16', criticality: 'Low' },
  { asset_id: 'AST-035', asset_name: 'CNC Ply Cutter AT-01', asset_description: 'Production cutter for Austin road and gravel frame ply kits', location_id: 'LOC-003', line_id: 'LINE-007', status: 'Green', manufacturer: 'VectorCut', model: 'VC-180', serial_no: 'VC00320250035', commission_date: '2023-09-02', criticality: 'High' },
  { asset_id: 'AST-036', asset_name: 'Layup Workstation AT-01', asset_description: 'Standardized layup bench for repeatable production takt and traceability', location_id: 'LOC-003', line_id: 'LINE-007', status: 'Green', manufacturer: 'LayForm', model: 'LW-100', serial_no: 'LW00320220036', commission_date: '2023-09-19', criticality: 'Low' },
  { asset_id: 'AST-037', asset_name: 'Vacuum Debulk Station AT-01', asset_description: 'Debulk chamber used between major laminate stages to stabilize stack-up', location_id: 'LOC-003', line_id: 'LINE-007', status: 'Green', manufacturer: 'VacuComp', model: 'VD-110', serial_no: 'VD00320230037', commission_date: '2023-10-06', criticality: 'Low' },
  { asset_id: 'AST-038', asset_name: 'Bladder Molding Press AT-01', asset_description: 'Hydraulic press for molded carbon frame sections on line A', location_id: 'LOC-003', line_id: 'LINE-007', status: 'Green', manufacturer: 'HydroMold', model: 'HM-120', serial_no: 'HM00320240038', commission_date: '2023-10-23', criticality: 'High' },
  { asset_id: 'AST-039', asset_name: 'Prepreg Freezer AT-02', asset_description: 'Secondary freezer supporting line B and overflow layup demand', location_id: 'LOC-003', line_id: 'LINE-008', status: 'Green', manufacturer: 'ThermoVault', model: 'CFZ-130', serial_no: 'CFZ00320250039', commission_date: '2023-11-09', criticality: 'Low' },
  { asset_id: 'AST-040', asset_name: 'Laser Ply Projection Station AT-02', asset_description: 'Projection-guided layup station for rapid operator training and accuracy', location_id: 'LOC-003', line_id: 'LINE-008', status: 'Green', manufacturer: 'LumaGuide', model: 'LG-140', serial_no: 'LG00320220040', commission_date: '2023-11-26', criticality: 'Low' },
  { asset_id: 'AST-041', asset_name: 'Layup Workstation AT-02', asset_description: 'Layup bench with digital traveler display and serialized kit scanning', location_id: 'LOC-003', line_id: 'LINE-008', status: 'Green', manufacturer: 'LayForm', model: 'LW-150', serial_no: 'LW00320230041', commission_date: '2023-12-13', criticality: 'Low' },
  { asset_id: 'AST-042', asset_name: 'Vacuum Debulk Station AT-02', asset_description: 'Secondary debulk chamber for line balancing and MTB/gravel schedule swings', location_id: 'LOC-003', line_id: 'LINE-008', status: 'Green', manufacturer: 'VacuComp', model: 'VD-160', serial_no: 'VD00320240042', commission_date: '2023-12-30', criticality: 'Low' },
  { asset_id: 'AST-043', asset_name: 'Bladder Molding Press AT-02', asset_description: 'Hydraulic molding press for line B frame tools', location_id: 'LOC-003', line_id: 'LINE-008', status: 'Red', manufacturer: 'HydroMold', model: 'HM-170', serial_no: 'HM00320250043', commission_date: '2024-01-16', criticality: 'High' },
  { asset_id: 'AST-044', asset_name: 'Bond Prep Abrasive Cell AT-01', asset_description: 'Contained abrasion and surface-prep cell for bond areas before adhesive application', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'BondFlow', model: 'BF-180', serial_no: 'BF00320220044', commission_date: '2024-02-02', criticality: 'Low' },
  { asset_id: 'AST-045', asset_name: 'Adhesive Dispensing Robot AT-01', asset_description: 'Automated meter-mix dispense cell for inserts, dropouts, and bonded interfaces', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'BondFlow', model: 'BF-100', serial_no: 'BF00320230045', commission_date: '2024-02-19', criticality: 'Low' },
  { asset_id: 'AST-046', asset_name: 'Cure Oven AT-01', asset_description: 'Thermal cure oven used for adhesive cure and selective post-cure cycles', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'HeatCycle', model: 'HC-110', serial_no: 'HC00320240046', commission_date: '2024-03-07', criticality: 'Low' },
  { asset_id: 'AST-047', asset_name: 'Trim Router Cell AT-01', asset_description: 'Routing cell for cured frame trim, access holes, and edge finishing', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'CarbonTrim', model: 'CR-120', serial_no: 'CR00320250047', commission_date: '2024-03-24', criticality: 'High' },
  { asset_id: 'AST-048', asset_name: 'Ultrasonic NDT Scanner AT-01', asset_description: 'NDT scan station for laminate integrity checks prior to final release', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'SonicInspect', model: 'SI-130', serial_no: 'SI00320220048', commission_date: '2024-04-10', criticality: 'Medium' },
  { asset_id: 'AST-049', asset_name: 'Air Compressor Plant AT-01', asset_description: 'Compressed air supply skid serving molding presses, valves, and pneumatic tooling', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Yellow', manufacturer: 'AirSys', model: 'AS-140', serial_no: 'AS00320230049', commission_date: '2024-04-27', criticality: 'Low' },
  { asset_id: 'AST-050', asset_name: 'Process Water Chiller AT-01', asset_description: 'Closed-loop chiller for press tooling, cutter vacuum system, and process cooling loads', location_id: 'LOC-003', line_id: 'LINE-009', status: 'Green', manufacturer: 'ThermoFluid', model: 'TF-150', serial_no: 'TF00320240050', commission_date: '2024-05-14', criticality: 'Low' },
];

const technicians = [
  { technician_id: 'TECH-001', technician_name: 'Lin Wei-Cheng', home_location_id: 'LOC-001', primary_skill: 'Metrology' },
  { technician_id: 'TECH-002', technician_name: 'Huang Mei-Lin', home_location_id: 'LOC-001', primary_skill: 'Cutting Systems' },
  { technician_id: 'TECH-003', technician_name: 'Daniel Kim', home_location_id: 'LOC-002', primary_skill: 'Controls / Calibration' },
  { technician_id: 'TECH-004', technician_name: 'Jason Ortiz', home_location_id: 'LOC-002', primary_skill: 'Vacuum / Utilities' },
  { technician_id: 'TECH-005', technician_name: 'Priya Nair', home_location_id: 'LOC-003', primary_skill: 'Hydraulics' },
  { technician_id: 'TECH-006', technician_name: 'Marcus Bell', home_location_id: 'LOC-003', primary_skill: 'Mechanical' },
  { technician_id: 'TECH-007', technician_name: 'Alicia Romero', home_location_id: 'LOC-003', primary_skill: 'Dispensing / Bonding' },
  { technician_id: 'TECH-008', technician_name: 'Sofia Chavez', home_location_id: 'LOC-002', primary_skill: 'Paint / Finish' },
  { technician_id: 'TECH-009', technician_name: 'Ethan Park', home_location_id: 'LOC-003', primary_skill: 'NDT / Inspection' },
  { technician_id: 'TECH-010', technician_name: 'Evan Reed', home_location_id: 'LOC-003', primary_skill: 'Thermal Systems' },
  { technician_id: 'TECH-011', technician_name: 'Kevin Hsu', home_location_id: 'LOC-002', primary_skill: 'General Maintenance' },
];

const suppliers = [
  { supplier_id: 'SUP-001', supplier_name: 'ColdChain Industrial', hq_country: 'Taiwan', lead_time_days: 21, criticality: 'Medium' },
  { supplier_id: 'SUP-002', supplier_name: 'VectorCut Systems', hq_country: 'Japan', lead_time_days: 28, criticality: 'High' },
  { supplier_id: 'SUP-003', supplier_name: 'LumaGuide Optics', hq_country: 'Germany', lead_time_days: 35, criticality: 'Medium' },
  { supplier_id: 'SUP-004', supplier_name: 'LayForm Tools', hq_country: 'Taiwan', lead_time_days: 14, criticality: 'Low' },
  { supplier_id: 'SUP-005', supplier_name: 'VacuComp Industrial', hq_country: 'United States', lead_time_days: 18, criticality: 'Medium' },
  { supplier_id: 'SUP-006', supplier_name: 'HydroMold Systems', hq_country: 'Italy', lead_time_days: 30, criticality: 'High' },
  { supplier_id: 'SUP-007', supplier_name: 'AeroClave Controls', hq_country: 'United States', lead_time_days: 32, criticality: 'High' },
  { supplier_id: 'SUP-008', supplier_name: 'CarbonTrim Tooling', hq_country: 'Switzerland', lead_time_days: 26, criticality: 'High' },
  { supplier_id: 'SUP-009', supplier_name: 'Precision Bore Tech', hq_country: 'Japan', lead_time_days: 24, criticality: 'Medium' },
  { supplier_id: 'SUP-010', supplier_name: 'SonicInspect', hq_country: 'United States', lead_time_days: 20, criticality: 'Medium' },
  { supplier_id: 'SUP-011', supplier_name: 'Metrix Precision', hq_country: 'Germany', lead_time_days: 22, criticality: 'Medium' },
  { supplier_id: 'SUP-012', supplier_name: 'BondFlow Automation', hq_country: 'United States', lead_time_days: 15, criticality: 'High' },
  { supplier_id: 'SUP-013', supplier_name: 'FinishSafe Coatings', hq_country: 'United States', lead_time_days: 10, criticality: 'Low' },
  { supplier_id: 'SUP-014', supplier_name: 'HeatCycle Systems', hq_country: 'United States', lead_time_days: 16, criticality: 'Medium' },
  { supplier_id: 'SUP-015', supplier_name: 'EnviroTest Controls', hq_country: 'United States', lead_time_days: 21, criticality: 'Medium' },
  { supplier_id: 'SUP-016', supplier_name: 'CleanAir Industrial', hq_country: 'United States', lead_time_days: 12, criticality: 'Low' },
  { supplier_id: 'SUP-017', supplier_name: 'AirSys Utilities', hq_country: 'United States', lead_time_days: 14, criticality: 'Medium' },
  { supplier_id: 'SUP-018', supplier_name: 'ThermoFluid Systems', hq_country: 'United States', lead_time_days: 18, criticality: 'Medium' },
  { supplier_id: 'SUP-019', supplier_name: 'SurfacePrep Materials', hq_country: 'United States', lead_time_days: 9, criticality: 'Low' },
];

const parts = [
  { part_id: 'PRT-001', part_name: 'Freezer Door Gasket Kit', part_description: 'Replacement magnetic door gasket for -18C prepreg storage freezers', unit_of_measure: 'kit', supplier_id: 'SUP-001', category: 'Mechanical', reorder_point: 4 },
  { part_id: 'PRT-002', part_name: 'RTD Temperature Probe', part_description: 'RTD sensor used for freezer temperature monitoring and alarm loops', unit_of_measure: 'each', supplier_id: 'SUP-001', category: 'Electrical', reorder_point: 6 },
  { part_id: 'PRT-003', part_name: 'Evaporator Fan Motor', part_description: 'Low-temp evaporator fan motor for internal freezer air circulation', unit_of_measure: 'each', supplier_id: 'SUP-001', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-004', part_name: 'Defrost Controller PCB', part_description: 'Control board for freezer defrost cycle logic and fault monitoring', unit_of_measure: 'each', supplier_id: 'SUP-001', category: 'Electrical', reorder_point: 1 },
  { part_id: 'PRT-005', part_name: 'Oscillating Knife Blade Pack', part_description: 'Carbide blade pack for CNC prepreg cutting heads', unit_of_measure: 'pack', supplier_id: 'SUP-002', category: 'Tooling', reorder_point: 12 },
  { part_id: 'PRT-006', part_name: 'Underlay Cutting Mat Roll', part_description: 'Sacrificial cutter underlay roll for ply tables', unit_of_measure: 'roll', supplier_id: 'SUP-002', category: 'Consumable', reorder_point: 4 },
  { part_id: 'PRT-007', part_name: 'Vacuum Plenum Filter Cartridge', part_description: 'Replacement cartridge for cutter vacuum hold-down system', unit_of_measure: 'each', supplier_id: 'SUP-002', category: 'Filter', reorder_point: 6 },
  { part_id: 'PRT-008', part_name: 'Servo Drive Belt', part_description: 'Timing belt for gantry and knife head servo stages', unit_of_measure: 'each', supplier_id: 'SUP-002', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-009', part_name: 'Projector Lamp Module', part_description: 'Light engine module for ply projection systems', unit_of_measure: 'each', supplier_id: 'SUP-003', category: 'Electrical', reorder_point: 2 },
  { part_id: 'PRT-010', part_name: 'Calibration Target Kit', part_description: 'Reference target used for laser projection calibration', unit_of_measure: 'kit', supplier_id: 'SUP-003', category: 'Calibration', reorder_point: 1 },
  { part_id: 'PRT-011', part_name: 'Heated Worktop Silicone Pad', part_description: 'Silicone heated-surface pad for ergonomic layup tables', unit_of_measure: 'each', supplier_id: 'SUP-004', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-012', part_name: 'Handheld Barcode Scanner Head', part_description: 'Replacement scanner head for traveler and kit verification', unit_of_measure: 'each', supplier_id: 'SUP-004', category: 'Electrical', reorder_point: 2 },
  { part_id: 'PRT-013', part_name: 'Vacuum Pump Seal Kit', part_description: 'Seal rebuild kit for debulk station vacuum pumps', unit_of_measure: 'kit', supplier_id: 'SUP-005', category: 'Mechanical', reorder_point: 3 },
  { part_id: 'PRT-014', part_name: 'High-Temp Vacuum Hose 25mm', part_description: 'Heat-resistant vacuum hose for chamber and tool hookups', unit_of_measure: 'm', supplier_id: 'SUP-005', category: 'Mechanical', reorder_point: 20 },
  { part_id: 'PRT-015', part_name: 'Digital Vacuum Transducer', part_description: 'Pressure sensor used for chamber vacuum setpoint control', unit_of_measure: 'each', supplier_id: 'SUP-005', category: 'Electrical', reorder_point: 2 },
  { part_id: 'PRT-016', part_name: 'Hydraulic Seal Kit', part_description: 'Cylinder and manifold seal kit for molding press hydraulic systems', unit_of_measure: 'kit', supplier_id: 'SUP-006', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-017', part_name: 'Mold Clamp Proximity Sensor', part_description: 'Clamp position sensor for press safety logic', unit_of_measure: 'each', supplier_id: 'SUP-006', category: 'Electrical', reorder_point: 4 },
  { part_id: 'PRT-018', part_name: 'Heated Platen Thermocouple', part_description: 'Thermocouple used to control mold platen heating zones', unit_of_measure: 'each', supplier_id: 'SUP-006', category: 'Electrical', reorder_point: 4 },
  { part_id: 'PRT-019', part_name: 'Silicone Bladder Set Road Frame', part_description: 'Reusable bladder kit for road-frame internal compaction tools', unit_of_measure: 'set', supplier_id: 'SUP-006', category: 'Tooling', reorder_point: 8 },
  { part_id: 'PRT-020', part_name: 'Silicone Bladder Set MTB Frame', part_description: 'Reusable bladder kit for MTB/gravel frame tools', unit_of_measure: 'set', supplier_id: 'SUP-006', category: 'Tooling', reorder_point: 6 },
  { part_id: 'PRT-021', part_name: 'Autoclave Door Gasket Ring', part_description: 'Pressure-rated door gasket for cure autoclaves', unit_of_measure: 'each', supplier_id: 'SUP-007', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-022', part_name: 'Pressure Transducer 0-16 bar', part_description: 'Pressure sensor for vessel pressure monitoring', unit_of_measure: 'each', supplier_id: 'SUP-007', category: 'Electrical', reorder_point: 2 },
  { part_id: 'PRT-023', part_name: 'Type-K Thermocouple Bundle', part_description: 'Bundle of thermocouples for tool and vessel mapping', unit_of_measure: 'bundle', supplier_id: 'SUP-007', category: 'Calibration', reorder_point: 4 },
  { part_id: 'PRT-024', part_name: 'HSK Spindle Cartridge', part_description: 'Main spindle cartridge for 5-axis trim router', unit_of_measure: 'each', supplier_id: 'SUP-008', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-025', part_name: 'PCD Router Bit Set', part_description: 'Diamond bit set for carbon trim operations', unit_of_measure: 'set', supplier_id: 'SUP-008', category: 'Tooling', reorder_point: 8 },
  { part_id: 'PRT-026', part_name: 'ER32 Collet Pack', part_description: 'Collet pack for router toolholding and changeover', unit_of_measure: 'pack', supplier_id: 'SUP-008', category: 'Tooling', reorder_point: 4 },
  { part_id: 'PRT-027', part_name: 'Reamer Tool Kit', part_description: 'Precision reamer kit for head tube and BB shell bores', unit_of_measure: 'kit', supplier_id: 'SUP-009', category: 'Tooling', reorder_point: 4 },
  { part_id: 'PRT-028', part_name: 'Coolant Pump Cartridge', part_description: 'Pump cartridge for drill/ream coolant system', unit_of_measure: 'each', supplier_id: 'SUP-009', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-029', part_name: 'UT Probe 5 MHz', part_description: 'Ultrasonic transducer probe for laminate inspection', unit_of_measure: 'each', supplier_id: 'SUP-010', category: 'Calibration', reorder_point: 2 },
  { part_id: 'PRT-030', part_name: 'Couplant Pump Diaphragm', part_description: 'Diaphragm service part for ultrasonic couplant pumps', unit_of_measure: 'each', supplier_id: 'SUP-010', category: 'Mechanical', reorder_point: 4 },
  { part_id: 'PRT-031', part_name: 'Reference Calibration Block', part_description: 'Certified reference block used for ultrasonic calibration', unit_of_measure: 'each', supplier_id: 'SUP-010', category: 'Calibration', reorder_point: 1 },
  { part_id: 'PRT-032', part_name: 'Touch Probe Stylus Set', part_description: 'Stylus replacement set for CMM probe heads', unit_of_measure: 'set', supplier_id: 'SUP-011', category: 'Calibration', reorder_point: 3 },
  { part_id: 'PRT-033', part_name: 'Probe Rack Module', part_description: 'Probe rack module for automatic stylus changeovers', unit_of_measure: 'each', supplier_id: 'SUP-011', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-034', part_name: 'Static Mixer Nozzle Pack', part_description: 'Disposable static mixer nozzles for two-part adhesive dispensing', unit_of_measure: 'pack', supplier_id: 'SUP-012', category: 'Consumable', reorder_point: 20 },
  { part_id: 'PRT-035', part_name: 'Metering Pump Seal Kit', part_description: 'Seal kit for precision metering pumps on adhesive robots', unit_of_measure: 'kit', supplier_id: 'SUP-012', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-036', part_name: 'Dispense Needle 1.2 mm Pack', part_description: 'Precision dispense needle pack for adhesive beads', unit_of_measure: 'pack', supplier_id: 'SUP-012', category: 'Consumable', reorder_point: 20 },
  { part_id: 'PRT-037', part_name: 'Booth Intake Filter Pack', part_description: 'Filter pack for downdraft paint booth airflow', unit_of_measure: 'pack', supplier_id: 'SUP-013', category: 'Filter', reorder_point: 4 },
  { part_id: 'PRT-038', part_name: 'Spray Gun Nozzle Set', part_description: 'Nozzle and cap set for premium frame paint systems', unit_of_measure: 'set', supplier_id: 'SUP-013', category: 'Tooling', reorder_point: 4 },
  { part_id: 'PRT-039', part_name: 'Oven Door Seal', part_description: 'Door seal for cure ovens', unit_of_measure: 'each', supplier_id: 'SUP-014', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-040', part_name: 'Recirculation Fan Motor', part_description: 'Replacement fan motor for cure oven circulation', unit_of_measure: 'each', supplier_id: 'SUP-014', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-041', part_name: 'Chamber Humidity Sensor', part_description: 'Humidity sensor for environmental test chamber', unit_of_measure: 'each', supplier_id: 'SUP-015', category: 'Electrical', reorder_point: 1 },
  { part_id: 'PRT-042', part_name: 'Filter Bag Set', part_description: 'Bag set for central dust collector particulate capture', unit_of_measure: 'set', supplier_id: 'SUP-016', category: 'Filter', reorder_point: 6 },
  { part_id: 'PRT-043', part_name: 'Compressor Inlet Filter', part_description: 'Air intake filter element for plant compressor skid', unit_of_measure: 'each', supplier_id: 'SUP-017', category: 'Filter', reorder_point: 4 },
  { part_id: 'PRT-044', part_name: 'Compressor V-Belt Set', part_description: 'Drive belt set for compressor motor transmission', unit_of_measure: 'set', supplier_id: 'SUP-017', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-045', part_name: 'Condenser Fan Motor', part_description: 'Fan motor for process water chiller condenser', unit_of_measure: 'each', supplier_id: 'SUP-018', category: 'Mechanical', reorder_point: 1 },
  { part_id: 'PRT-046', part_name: 'Water Pump Seal Kit', part_description: 'Seal kit for chiller circulation pump', unit_of_measure: 'kit', supplier_id: 'SUP-018', category: 'Mechanical', reorder_point: 2 },
  { part_id: 'PRT-047', part_name: 'Abrasive Belt 120 Grit', part_description: 'Surface-prep abrasive belts for bond-prep cell', unit_of_measure: 'belt', supplier_id: 'SUP-019', category: 'Consumable', reorder_point: 24 },
];

const inventory = [
  { inventory_id: 'INV-001', part_id: 'PRT-001', location_id: 'LOC-001', on_hand_qty: 11, allocated_qty: 1, on_order_qty: 1, bin_location: '001-B12' },
  { inventory_id: 'INV-002', part_id: 'PRT-001', location_id: 'LOC-002', on_hand_qty: 18, allocated_qty: 4, on_order_qty: 3, bin_location: '002-A01' },
  { inventory_id: 'INV-003', part_id: 'PRT-001', location_id: 'LOC-003', on_hand_qty: 9, allocated_qty: 0, on_order_qty: 4, bin_location: '003-B12' },
  { inventory_id: 'INV-004', part_id: 'PRT-002', location_id: 'LOC-001', on_hand_qty: 38, allocated_qty: 7, on_order_qty: 4, bin_location: '001-C01' },
  { inventory_id: 'INV-005', part_id: 'PRT-002', location_id: 'LOC-002', on_hand_qty: 14, allocated_qty: 2, on_order_qty: 1, bin_location: '002-B06' },
  { inventory_id: 'INV-006', part_id: 'PRT-002', location_id: 'LOC-003', on_hand_qty: 14, allocated_qty: 0, on_order_qty: 2, bin_location: '003-C10' },
  { inventory_id: 'INV-007', part_id: 'PRT-003', location_id: 'LOC-001', on_hand_qty: 20, allocated_qty: 4, on_order_qty: 0, bin_location: '001-D02' },
  { inventory_id: 'INV-008', part_id: 'PRT-003', location_id: 'LOC-002', on_hand_qty: 10, allocated_qty: 2, on_order_qty: 4, bin_location: '002-B12' },
  { inventory_id: 'INV-009', part_id: 'PRT-003', location_id: 'LOC-003', on_hand_qty: 23, allocated_qty: 3, on_order_qty: 2, bin_location: '003-A04' },
  { inventory_id: 'INV-010', part_id: 'PRT-004', location_id: 'LOC-001', on_hand_qty: 10, allocated_qty: 3, on_order_qty: 2, bin_location: '001-B06' },
  { inventory_id: 'INV-011', part_id: 'PRT-004', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 0, bin_location: '002-B09' },
  { inventory_id: 'INV-012', part_id: 'PRT-004', location_id: 'LOC-003', on_hand_qty: 16, allocated_qty: 3, on_order_qty: 2, bin_location: '003-B11' },
  { inventory_id: 'INV-013', part_id: 'PRT-005', location_id: 'LOC-001', on_hand_qty: 24, allocated_qty: 0, on_order_qty: 2, bin_location: '001-D05' },
  { inventory_id: 'INV-014', part_id: 'PRT-005', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 2, on_order_qty: 5, bin_location: '002-B11' },
  { inventory_id: 'INV-015', part_id: 'PRT-005', location_id: 'LOC-003', on_hand_qty: 22, allocated_qty: 7, on_order_qty: 2, bin_location: '003-C03' },
  { inventory_id: 'INV-016', part_id: 'PRT-006', location_id: 'LOC-001', on_hand_qty: 19, allocated_qty: 2, on_order_qty: 4, bin_location: '001-D10' },
  { inventory_id: 'INV-017', part_id: 'PRT-006', location_id: 'LOC-002', on_hand_qty: 12, allocated_qty: 1, on_order_qty: 4, bin_location: '002-D02' },
  { inventory_id: 'INV-018', part_id: 'PRT-006', location_id: 'LOC-003', on_hand_qty: 6, allocated_qty: 2, on_order_qty: 2, bin_location: '003-D10' },
  { inventory_id: 'INV-019', part_id: 'PRT-007', location_id: 'LOC-001', on_hand_qty: 8, allocated_qty: 2, on_order_qty: 7, bin_location: '001-C09' },
  { inventory_id: 'INV-020', part_id: 'PRT-007', location_id: 'LOC-002', on_hand_qty: 4, allocated_qty: 1, on_order_qty: 12, bin_location: '002-C02' },
  { inventory_id: 'INV-021', part_id: 'PRT-007', location_id: 'LOC-003', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 0, bin_location: '003-C09' },
  { inventory_id: 'INV-022', part_id: 'PRT-008', location_id: 'LOC-001', on_hand_qty: 15, allocated_qty: 5, on_order_qty: 2, bin_location: '001-B03' },
  { inventory_id: 'INV-023', part_id: 'PRT-008', location_id: 'LOC-002', on_hand_qty: 6, allocated_qty: 2, on_order_qty: 0, bin_location: '002-C08' },
  { inventory_id: 'INV-024', part_id: 'PRT-008', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 2, on_order_qty: 1, bin_location: '003-A04' },
  { inventory_id: 'INV-025', part_id: 'PRT-009', location_id: 'LOC-001', on_hand_qty: 40, allocated_qty: 11, on_order_qty: 3, bin_location: '001-A09' },
  { inventory_id: 'INV-026', part_id: 'PRT-009', location_id: 'LOC-002', on_hand_qty: 5, allocated_qty: 1, on_order_qty: 4, bin_location: '002-B05' },
  { inventory_id: 'INV-027', part_id: 'PRT-009', location_id: 'LOC-003', on_hand_qty: 8, allocated_qty: 2, on_order_qty: 1, bin_location: '003-C07' },
  { inventory_id: 'INV-028', part_id: 'PRT-010', location_id: 'LOC-001', on_hand_qty: 27, allocated_qty: 7, on_order_qty: 0, bin_location: '001-B04' },
  { inventory_id: 'INV-029', part_id: 'PRT-010', location_id: 'LOC-002', on_hand_qty: 11, allocated_qty: 1, on_order_qty: 4, bin_location: '002-B01' },
  { inventory_id: 'INV-030', part_id: 'PRT-010', location_id: 'LOC-003', on_hand_qty: 9, allocated_qty: 0, on_order_qty: 0, bin_location: '003-C02' },
  { inventory_id: 'INV-031', part_id: 'PRT-011', location_id: 'LOC-001', on_hand_qty: 36, allocated_qty: 10, on_order_qty: 3, bin_location: '001-B09' },
  { inventory_id: 'INV-032', part_id: 'PRT-011', location_id: 'LOC-002', on_hand_qty: 16, allocated_qty: 3, on_order_qty: 3, bin_location: '002-B02' },
  { inventory_id: 'INV-033', part_id: 'PRT-011', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 3, on_order_qty: 3, bin_location: '003-D12' },
  { inventory_id: 'INV-034', part_id: 'PRT-012', location_id: 'LOC-001', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 2, bin_location: '001-A04' },
  { inventory_id: 'INV-035', part_id: 'PRT-012', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 1, bin_location: '002-D03' },
  { inventory_id: 'INV-036', part_id: 'PRT-012', location_id: 'LOC-003', on_hand_qty: 9, allocated_qty: 0, on_order_qty: 3, bin_location: '003-A01' },
  { inventory_id: 'INV-037', part_id: 'PRT-013', location_id: 'LOC-001', on_hand_qty: 38, allocated_qty: 12, on_order_qty: 1, bin_location: '001-B07' },
  { inventory_id: 'INV-038', part_id: 'PRT-013', location_id: 'LOC-002', on_hand_qty: 16, allocated_qty: 3, on_order_qty: 0, bin_location: '002-B07' },
  { inventory_id: 'INV-039', part_id: 'PRT-013', location_id: 'LOC-003', on_hand_qty: 10, allocated_qty: 3, on_order_qty: 2, bin_location: '003-D12' },
  { inventory_id: 'INV-040', part_id: 'PRT-014', location_id: 'LOC-001', on_hand_qty: 39, allocated_qty: 3, on_order_qty: 4, bin_location: '001-B01' },
  { inventory_id: 'INV-041', part_id: 'PRT-014', location_id: 'LOC-002', on_hand_qty: 2, allocated_qty: 0, on_order_qty: 0, bin_location: '002-D09' },
  { inventory_id: 'INV-042', part_id: 'PRT-014', location_id: 'LOC-003', on_hand_qty: 3, allocated_qty: 0, on_order_qty: 2, bin_location: '003-A10' },
  { inventory_id: 'INV-043', part_id: 'PRT-015', location_id: 'LOC-001', on_hand_qty: 8, allocated_qty: 0, on_order_qty: 4, bin_location: '001-B10' },
  { inventory_id: 'INV-044', part_id: 'PRT-015', location_id: 'LOC-002', on_hand_qty: 3, allocated_qty: 1, on_order_qty: 4, bin_location: '002-B11' },
  { inventory_id: 'INV-045', part_id: 'PRT-015', location_id: 'LOC-003', on_hand_qty: 10, allocated_qty: 3, on_order_qty: 1, bin_location: '003-C08' },
  { inventory_id: 'INV-046', part_id: 'PRT-016', location_id: 'LOC-001', on_hand_qty: 24, allocated_qty: 7, on_order_qty: 4, bin_location: '001-A02' },
  { inventory_id: 'INV-047', part_id: 'PRT-016', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 1, bin_location: '002-C02' },
  { inventory_id: 'INV-048', part_id: 'PRT-016', location_id: 'LOC-003', on_hand_qty: 11, allocated_qty: 1, on_order_qty: 3, bin_location: '003-C10' },
  { inventory_id: 'INV-049', part_id: 'PRT-017', location_id: 'LOC-001', on_hand_qty: 37, allocated_qty: 8, on_order_qty: 2, bin_location: '001-A03' },
  { inventory_id: 'INV-050', part_id: 'PRT-017', location_id: 'LOC-002', on_hand_qty: 4, allocated_qty: 0, on_order_qty: 4, bin_location: '002-C10' },
  { inventory_id: 'INV-051', part_id: 'PRT-017', location_id: 'LOC-003', on_hand_qty: 8, allocated_qty: 2, on_order_qty: 2, bin_location: '003-D05' },
  { inventory_id: 'INV-052', part_id: 'PRT-018', location_id: 'LOC-001', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 4, bin_location: '001-A01' },
  { inventory_id: 'INV-053', part_id: 'PRT-018', location_id: 'LOC-002', on_hand_qty: 5, allocated_qty: 1, on_order_qty: 2, bin_location: '002-D09' },
  { inventory_id: 'INV-054', part_id: 'PRT-018', location_id: 'LOC-003', on_hand_qty: 2, allocated_qty: 0, on_order_qty: 1, bin_location: '003-B09' },
  { inventory_id: 'INV-055', part_id: 'PRT-019', location_id: 'LOC-001', on_hand_qty: 6, allocated_qty: 2, on_order_qty: 2, bin_location: '001-D03' },
  { inventory_id: 'INV-056', part_id: 'PRT-019', location_id: 'LOC-002', on_hand_qty: 10, allocated_qty: 0, on_order_qty: 5, bin_location: '002-B11' },
  { inventory_id: 'INV-057', part_id: 'PRT-019', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 4, on_order_qty: 6, bin_location: '003-B04' },
  { inventory_id: 'INV-058', part_id: 'PRT-020', location_id: 'LOC-001', on_hand_qty: 14, allocated_qty: 0, on_order_qty: 1, bin_location: '001-C07' },
  { inventory_id: 'INV-059', part_id: 'PRT-020', location_id: 'LOC-002', on_hand_qty: 9, allocated_qty: 0, on_order_qty: 6, bin_location: '002-A08' },
  { inventory_id: 'INV-060', part_id: 'PRT-020', location_id: 'LOC-003', on_hand_qty: 16, allocated_qty: 2, on_order_qty: 2, bin_location: '003-B04' },
  { inventory_id: 'INV-061', part_id: 'PRT-021', location_id: 'LOC-001', on_hand_qty: 5, allocated_qty: 1, on_order_qty: 2, bin_location: '001-A05' },
  { inventory_id: 'INV-062', part_id: 'PRT-021', location_id: 'LOC-002', on_hand_qty: 17, allocated_qty: 5, on_order_qty: 4, bin_location: '002-C01' },
  { inventory_id: 'INV-063', part_id: 'PRT-021', location_id: 'LOC-003', on_hand_qty: 7, allocated_qty: 2, on_order_qty: 2, bin_location: '003-A02' },
  { inventory_id: 'INV-064', part_id: 'PRT-022', location_id: 'LOC-001', on_hand_qty: 31, allocated_qty: 6, on_order_qty: 4, bin_location: '001-A07' },
  { inventory_id: 'INV-065', part_id: 'PRT-022', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 0, on_order_qty: 3, bin_location: '002-A09' },
  { inventory_id: 'INV-066', part_id: 'PRT-022', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 3, on_order_qty: 0, bin_location: '003-C10' },
  { inventory_id: 'INV-067', part_id: 'PRT-023', location_id: 'LOC-001', on_hand_qty: 24, allocated_qty: 8, on_order_qty: 2, bin_location: '001-D06' },
  { inventory_id: 'INV-068', part_id: 'PRT-023', location_id: 'LOC-002', on_hand_qty: 10, allocated_qty: 1, on_order_qty: 1, bin_location: '002-D11' },
  { inventory_id: 'INV-069', part_id: 'PRT-023', location_id: 'LOC-003', on_hand_qty: 21, allocated_qty: 4, on_order_qty: 3, bin_location: '003-A05' },
  { inventory_id: 'INV-070', part_id: 'PRT-024', location_id: 'LOC-001', on_hand_qty: 22, allocated_qty: 5, on_order_qty: 3, bin_location: '001-D08' },
  { inventory_id: 'INV-071', part_id: 'PRT-024', location_id: 'LOC-002', on_hand_qty: 17, allocated_qty: 5, on_order_qty: 1, bin_location: '002-A05' },
  { inventory_id: 'INV-072', part_id: 'PRT-024', location_id: 'LOC-003', on_hand_qty: 4, allocated_qty: 0, on_order_qty: 2, bin_location: '003-B04' },
  { inventory_id: 'INV-073', part_id: 'PRT-025', location_id: 'LOC-001', on_hand_qty: 13, allocated_qty: 1, on_order_qty: 7, bin_location: '001-A08' },
  { inventory_id: 'INV-074', part_id: 'PRT-025', location_id: 'LOC-002', on_hand_qty: 7, allocated_qty: 2, on_order_qty: 6, bin_location: '002-D07' },
  { inventory_id: 'INV-075', part_id: 'PRT-025', location_id: 'LOC-003', on_hand_qty: 22, allocated_qty: 0, on_order_qty: 0, bin_location: '003-D04' },
  { inventory_id: 'INV-076', part_id: 'PRT-026', location_id: 'LOC-001', on_hand_qty: 15, allocated_qty: 0, on_order_qty: 4, bin_location: '001-B02' },
  { inventory_id: 'INV-077', part_id: 'PRT-026', location_id: 'LOC-002', on_hand_qty: 5, allocated_qty: 1, on_order_qty: 12, bin_location: '002-D10' },
  { inventory_id: 'INV-078', part_id: 'PRT-026', location_id: 'LOC-003', on_hand_qty: 19, allocated_qty: 3, on_order_qty: 1, bin_location: '003-D08' },
  { inventory_id: 'INV-079', part_id: 'PRT-027', location_id: 'LOC-001', on_hand_qty: 20, allocated_qty: 2, on_order_qty: 4, bin_location: '001-D11' },
  { inventory_id: 'INV-080', part_id: 'PRT-027', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 11, bin_location: '002-C04' },
  { inventory_id: 'INV-081', part_id: 'PRT-027', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 2, bin_location: '003-B04' },
  { inventory_id: 'INV-082', part_id: 'PRT-028', location_id: 'LOC-001', on_hand_qty: 28, allocated_qty: 3, on_order_qty: 0, bin_location: '001-D07' },
  { inventory_id: 'INV-083', part_id: 'PRT-028', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 0, bin_location: '002-B07' },
  { inventory_id: 'INV-084', part_id: 'PRT-028', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 7, bin_location: '003-A06' },
  { inventory_id: 'INV-085', part_id: 'PRT-029', location_id: 'LOC-001', on_hand_qty: 23, allocated_qty: 3, on_order_qty: 3, bin_location: '001-B05' },
  { inventory_id: 'INV-086', part_id: 'PRT-029', location_id: 'LOC-002', on_hand_qty: 16, allocated_qty: 3, on_order_qty: 2, bin_location: '002-D12' },
  { inventory_id: 'INV-087', part_id: 'PRT-029', location_id: 'LOC-003', on_hand_qty: 6, allocated_qty: 2, on_order_qty: 4, bin_location: '003-A07' },
  { inventory_id: 'INV-088', part_id: 'PRT-030', location_id: 'LOC-001', on_hand_qty: 40, allocated_qty: 10, on_order_qty: 3, bin_location: '001-B08' },
  { inventory_id: 'INV-089', part_id: 'PRT-030', location_id: 'LOC-002', on_hand_qty: 2, allocated_qty: 0, on_order_qty: 5, bin_location: '002-B08' },
  { inventory_id: 'INV-090', part_id: 'PRT-030', location_id: 'LOC-003', on_hand_qty: 14, allocated_qty: 2, on_order_qty: 3, bin_location: '003-C02' },
  { inventory_id: 'INV-091', part_id: 'PRT-031', location_id: 'LOC-001', on_hand_qty: 34, allocated_qty: 0, on_order_qty: 2, bin_location: '001-B11' },
  { inventory_id: 'INV-092', part_id: 'PRT-031', location_id: 'LOC-002', on_hand_qty: 2, allocated_qty: 0, on_order_qty: 1, bin_location: '002-A10' },
  { inventory_id: 'INV-093', part_id: 'PRT-031', location_id: 'LOC-003', on_hand_qty: 6, allocated_qty: 1, on_order_qty: 0, bin_location: '003-B08' },
  { inventory_id: 'INV-094', part_id: 'PRT-032', location_id: 'LOC-001', on_hand_qty: 20, allocated_qty: 4, on_order_qty: 4, bin_location: '001-A03' },
  { inventory_id: 'INV-095', part_id: 'PRT-032', location_id: 'LOC-002', on_hand_qty: 4, allocated_qty: 0, on_order_qty: 4, bin_location: '002-D07' },
  { inventory_id: 'INV-096', part_id: 'PRT-032', location_id: 'LOC-003', on_hand_qty: 20, allocated_qty: 5, on_order_qty: 1, bin_location: '003-A12' },
  { inventory_id: 'INV-097', part_id: 'PRT-033', location_id: 'LOC-001', on_hand_qty: 23, allocated_qty: 0, on_order_qty: 2, bin_location: '001-D11' },
  { inventory_id: 'INV-098', part_id: 'PRT-033', location_id: 'LOC-002', on_hand_qty: 3, allocated_qty: 1, on_order_qty: 0, bin_location: '002-D08' },
  { inventory_id: 'INV-099', part_id: 'PRT-033', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 3, on_order_qty: 1, bin_location: '003-D03' },
  { inventory_id: 'INV-100', part_id: 'PRT-034', location_id: 'LOC-001', on_hand_qty: 37, allocated_qty: 12, on_order_qty: 8, bin_location: '001-D08' },
  { inventory_id: 'INV-101', part_id: 'PRT-034', location_id: 'LOC-002', on_hand_qty: 9, allocated_qty: 1, on_order_qty: 1, bin_location: '002-C08' },
  { inventory_id: 'INV-102', part_id: 'PRT-034', location_id: 'LOC-003', on_hand_qty: 20, allocated_qty: 4, on_order_qty: 10, bin_location: '003-D06' },
  { inventory_id: 'INV-103', part_id: 'PRT-035', location_id: 'LOC-001', on_hand_qty: 5, allocated_qty: 0, on_order_qty: 3, bin_location: '001-B06' },
  { inventory_id: 'INV-104', part_id: 'PRT-035', location_id: 'LOC-002', on_hand_qty: 11, allocated_qty: 2, on_order_qty: 4, bin_location: '002-A09' },
  { inventory_id: 'INV-105', part_id: 'PRT-035', location_id: 'LOC-003', on_hand_qty: 9, allocated_qty: 3, on_order_qty: 3, bin_location: '003-B12' },
  { inventory_id: 'INV-106', part_id: 'PRT-036', location_id: 'LOC-001', on_hand_qty: 34, allocated_qty: 0, on_order_qty: 1, bin_location: '001-C04' },
  { inventory_id: 'INV-107', part_id: 'PRT-036', location_id: 'LOC-002', on_hand_qty: 8, allocated_qty: 2, on_order_qty: 9, bin_location: '002-C08' },
  { inventory_id: 'INV-108', part_id: 'PRT-036', location_id: 'LOC-003', on_hand_qty: 13, allocated_qty: 3, on_order_qty: 11, bin_location: '003-C06' },
  { inventory_id: 'INV-109', part_id: 'PRT-037', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 3, bin_location: '001-A12' },
  { inventory_id: 'INV-110', part_id: 'PRT-037', location_id: 'LOC-002', on_hand_qty: 11, allocated_qty: 1, on_order_qty: 1, bin_location: '002-B12' },
  { inventory_id: 'INV-111', part_id: 'PRT-037', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 1, bin_location: '003-B05' },
  { inventory_id: 'INV-112', part_id: 'PRT-038', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 0, bin_location: '001-B05' },
  { inventory_id: 'INV-113', part_id: 'PRT-038', location_id: 'LOC-002', on_hand_qty: 2, allocated_qty: 0, on_order_qty: 11, bin_location: '002-B11' },
  { inventory_id: 'INV-114', part_id: 'PRT-038', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 7, bin_location: '003-D08' },
  { inventory_id: 'INV-115', part_id: 'PRT-039', location_id: 'LOC-001', on_hand_qty: 25, allocated_qty: 4, on_order_qty: 3, bin_location: '001-A02' },
  { inventory_id: 'INV-116', part_id: 'PRT-039', location_id: 'LOC-002', on_hand_qty: 16, allocated_qty: 4, on_order_qty: 0, bin_location: '002-B03' },
  { inventory_id: 'INV-117', part_id: 'PRT-039', location_id: 'LOC-003', on_hand_qty: 4, allocated_qty: 0, on_order_qty: 0, bin_location: '003-D10' },
  { inventory_id: 'INV-118', part_id: 'PRT-040', location_id: 'LOC-001', on_hand_qty: 18, allocated_qty: 3, on_order_qty: 3, bin_location: '001-C10' },
  { inventory_id: 'INV-119', part_id: 'PRT-040', location_id: 'LOC-002', on_hand_qty: 10, allocated_qty: 0, on_order_qty: 4, bin_location: '002-A04' },
  { inventory_id: 'INV-120', part_id: 'PRT-040', location_id: 'LOC-003', on_hand_qty: 23, allocated_qty: 1, on_order_qty: 1, bin_location: '003-B03' },
  { inventory_id: 'INV-121', part_id: 'PRT-041', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 6, bin_location: '001-D12' },
  { inventory_id: 'INV-122', part_id: 'PRT-041', location_id: 'LOC-002', on_hand_qty: 10, allocated_qty: 1, on_order_qty: 2, bin_location: '002-C12' },
  { inventory_id: 'INV-123', part_id: 'PRT-041', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 4, bin_location: '003-B07' },
  { inventory_id: 'INV-124', part_id: 'PRT-042', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 4, bin_location: '001-B02' },
  { inventory_id: 'INV-125', part_id: 'PRT-042', location_id: 'LOC-002', on_hand_qty: 6, allocated_qty: 2, on_order_qty: 11, bin_location: '002-C08' },
  { inventory_id: 'INV-126', part_id: 'PRT-042', location_id: 'LOC-003', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 11, bin_location: '003-D05' },
  { inventory_id: 'INV-127', part_id: 'PRT-043', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 1, bin_location: '001-A07' },
  { inventory_id: 'INV-128', part_id: 'PRT-043', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 3, bin_location: '002-A11' },
  { inventory_id: 'INV-129', part_id: 'PRT-043', location_id: 'LOC-003', on_hand_qty: 7, allocated_qty: 1, on_order_qty: 8, bin_location: '003-D05' },
  { inventory_id: 'INV-130', part_id: 'PRT-044', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 1, bin_location: '001-D06' },
  { inventory_id: 'INV-131', part_id: 'PRT-044', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 2, bin_location: '002-C07' },
  { inventory_id: 'INV-132', part_id: 'PRT-044', location_id: 'LOC-003', on_hand_qty: 23, allocated_qty: 6, on_order_qty: 4, bin_location: '003-A08' },
  { inventory_id: 'INV-133', part_id: 'PRT-045', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 1, bin_location: '001-D09' },
  { inventory_id: 'INV-134', part_id: 'PRT-045', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 0, bin_location: '002-B09' },
  { inventory_id: 'INV-135', part_id: 'PRT-045', location_id: 'LOC-003', on_hand_qty: 22, allocated_qty: 7, on_order_qty: 0, bin_location: '003-B05' },
  { inventory_id: 'INV-136', part_id: 'PRT-046', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 11, bin_location: '001-D02' },
  { inventory_id: 'INV-137', part_id: 'PRT-046', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 4, bin_location: '002-A09' },
  { inventory_id: 'INV-138', part_id: 'PRT-046', location_id: 'LOC-003', on_hand_qty: 9, allocated_qty: 0, on_order_qty: 3, bin_location: '003-A11' },
  { inventory_id: 'INV-139', part_id: 'PRT-047', location_id: 'LOC-001', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 8, bin_location: '001-C07' },
  { inventory_id: 'INV-140', part_id: 'PRT-047', location_id: 'LOC-002', on_hand_qty: 0, allocated_qty: 0, on_order_qty: 8, bin_location: '002-B07' },
  { inventory_id: 'INV-141', part_id: 'PRT-047', location_id: 'LOC-003', on_hand_qty: 6, allocated_qty: 0, on_order_qty: 4, bin_location: '003-D06' },
];

const assetPartMap = [
  { asset_part_map_id: 'APM-001', asset_id: 'AST-001', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-002', asset_id: 'AST-001', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-003', asset_id: 'AST-001', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-004', asset_id: 'AST-001', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-005', asset_id: 'AST-002', part_id: 'PRT-005', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-006', asset_id: 'AST-002', part_id: 'PRT-006', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-007', asset_id: 'AST-002', part_id: 'PRT-007', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-008', asset_id: 'AST-002', part_id: 'PRT-008', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-009', asset_id: 'AST-003', part_id: 'PRT-009', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-010', asset_id: 'AST-003', part_id: 'PRT-010', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-011', asset_id: 'AST-004', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-012', asset_id: 'AST-004', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-013', asset_id: 'AST-005', part_id: 'PRT-013', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-014', asset_id: 'AST-005', part_id: 'PRT-014', consumption_type: 'Preventive Maintenance', qty_per_pm: 2 },
  { asset_part_map_id: 'APM-015', asset_id: 'AST-005', part_id: 'PRT-015', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-016', asset_id: 'AST-006', part_id: 'PRT-016', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-017', asset_id: 'AST-006', part_id: 'PRT-017', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-018', asset_id: 'AST-006', part_id: 'PRT-018', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-019', asset_id: 'AST-006', part_id: 'PRT-019', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-020', asset_id: 'AST-007', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-021', asset_id: 'AST-007', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-022', asset_id: 'AST-007', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-023', asset_id: 'AST-007', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-024', asset_id: 'AST-008', part_id: 'PRT-005', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-025', asset_id: 'AST-008', part_id: 'PRT-006', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-026', asset_id: 'AST-008', part_id: 'PRT-007', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-027', asset_id: 'AST-008', part_id: 'PRT-008', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-028', asset_id: 'AST-009', part_id: 'PRT-009', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-029', asset_id: 'AST-009', part_id: 'PRT-010', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-030', asset_id: 'AST-010', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-031', asset_id: 'AST-010', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-032', asset_id: 'AST-011', part_id: 'PRT-013', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-033', asset_id: 'AST-011', part_id: 'PRT-014', consumption_type: 'Preventive Maintenance', qty_per_pm: 2 },
  { asset_part_map_id: 'APM-034', asset_id: 'AST-011', part_id: 'PRT-015', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-035', asset_id: 'AST-012', part_id: 'PRT-016', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-036', asset_id: 'AST-012', part_id: 'PRT-017', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-037', asset_id: 'AST-012', part_id: 'PRT-018', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-038', asset_id: 'AST-012', part_id: 'PRT-020', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-039', asset_id: 'AST-013', part_id: 'PRT-021', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-040', asset_id: 'AST-013', part_id: 'PRT-022', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-041', asset_id: 'AST-013', part_id: 'PRT-023', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-042', asset_id: 'AST-014', part_id: 'PRT-024', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-043', asset_id: 'AST-014', part_id: 'PRT-025', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-044', asset_id: 'AST-014', part_id: 'PRT-026', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-045', asset_id: 'AST-015', part_id: 'PRT-027', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-046', asset_id: 'AST-015', part_id: 'PRT-028', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-047', asset_id: 'AST-016', part_id: 'PRT-029', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-048', asset_id: 'AST-016', part_id: 'PRT-030', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-049', asset_id: 'AST-016', part_id: 'PRT-031', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-050', asset_id: 'AST-017', part_id: 'PRT-032', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-051', asset_id: 'AST-017', part_id: 'PRT-033', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-052', asset_id: 'AST-018', part_id: 'PRT-034', consumption_type: 'Wear/Consumable', qty_per_pm: 5 },
  { asset_part_map_id: 'APM-053', asset_id: 'AST-018', part_id: 'PRT-035', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-054', asset_id: 'AST-018', part_id: 'PRT-036', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-055', asset_id: 'AST-019', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-056', asset_id: 'AST-019', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-057', asset_id: 'AST-019', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-058', asset_id: 'AST-019', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-059', asset_id: 'AST-020', part_id: 'PRT-005', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-060', asset_id: 'AST-020', part_id: 'PRT-006', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-061', asset_id: 'AST-020', part_id: 'PRT-007', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-062', asset_id: 'AST-020', part_id: 'PRT-008', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-063', asset_id: 'AST-021', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-064', asset_id: 'AST-021', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-065', asset_id: 'AST-022', part_id: 'PRT-021', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-066', asset_id: 'AST-022', part_id: 'PRT-022', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-067', asset_id: 'AST-022', part_id: 'PRT-023', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-068', asset_id: 'AST-023', part_id: 'PRT-029', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-069', asset_id: 'AST-023', part_id: 'PRT-031', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-070', asset_id: 'AST-024', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-071', asset_id: 'AST-024', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-072', asset_id: 'AST-024', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-073', asset_id: 'AST-024', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-074', asset_id: 'AST-025', part_id: 'PRT-009', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-075', asset_id: 'AST-025', part_id: 'PRT-010', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-076', asset_id: 'AST-026', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-077', asset_id: 'AST-026', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-078', asset_id: 'AST-027', part_id: 'PRT-013', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-079', asset_id: 'AST-027', part_id: 'PRT-014', consumption_type: 'Preventive Maintenance', qty_per_pm: 2 },
  { asset_part_map_id: 'APM-080', asset_id: 'AST-027', part_id: 'PRT-015', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-081', asset_id: 'AST-028', part_id: 'PRT-016', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-082', asset_id: 'AST-028', part_id: 'PRT-017', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-083', asset_id: 'AST-028', part_id: 'PRT-018', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-084', asset_id: 'AST-028', part_id: 'PRT-019', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-085', asset_id: 'AST-028', part_id: 'PRT-020', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-086', asset_id: 'AST-029', part_id: 'PRT-037', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-087', asset_id: 'AST-029', part_id: 'PRT-038', consumption_type: 'Preventive Maintenance', qty_per_pm: 5 },
  { asset_part_map_id: 'APM-088', asset_id: 'AST-030', part_id: 'PRT-039', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-089', asset_id: 'AST-030', part_id: 'PRT-040', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-090', asset_id: 'AST-031', part_id: 'PRT-041', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-091', asset_id: 'AST-032', part_id: 'PRT-032', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-092', asset_id: 'AST-032', part_id: 'PRT-033', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-093', asset_id: 'AST-033', part_id: 'PRT-042', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-094', asset_id: 'AST-034', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-095', asset_id: 'AST-034', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-096', asset_id: 'AST-034', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-097', asset_id: 'AST-034', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-098', asset_id: 'AST-035', part_id: 'PRT-005', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-099', asset_id: 'AST-035', part_id: 'PRT-006', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-100', asset_id: 'AST-035', part_id: 'PRT-007', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-101', asset_id: 'AST-035', part_id: 'PRT-008', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-102', asset_id: 'AST-036', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-103', asset_id: 'AST-036', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-104', asset_id: 'AST-037', part_id: 'PRT-013', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-105', asset_id: 'AST-037', part_id: 'PRT-014', consumption_type: 'Preventive Maintenance', qty_per_pm: 2 },
  { asset_part_map_id: 'APM-106', asset_id: 'AST-037', part_id: 'PRT-015', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-107', asset_id: 'AST-038', part_id: 'PRT-016', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-108', asset_id: 'AST-038', part_id: 'PRT-017', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-109', asset_id: 'AST-038', part_id: 'PRT-018', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-110', asset_id: 'AST-038', part_id: 'PRT-019', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-111', asset_id: 'AST-038', part_id: 'PRT-020', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-112', asset_id: 'AST-039', part_id: 'PRT-001', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-113', asset_id: 'AST-039', part_id: 'PRT-002', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-114', asset_id: 'AST-039', part_id: 'PRT-003', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-115', asset_id: 'AST-039', part_id: 'PRT-004', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-116', asset_id: 'AST-040', part_id: 'PRT-009', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-117', asset_id: 'AST-040', part_id: 'PRT-010', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-118', asset_id: 'AST-041', part_id: 'PRT-011', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-119', asset_id: 'AST-041', part_id: 'PRT-012', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-120', asset_id: 'AST-042', part_id: 'PRT-013', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-121', asset_id: 'AST-042', part_id: 'PRT-014', consumption_type: 'Preventive Maintenance', qty_per_pm: 2 },
  { asset_part_map_id: 'APM-122', asset_id: 'AST-042', part_id: 'PRT-015', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-123', asset_id: 'AST-043', part_id: 'PRT-016', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-124', asset_id: 'AST-043', part_id: 'PRT-017', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-125', asset_id: 'AST-043', part_id: 'PRT-018', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-126', asset_id: 'AST-043', part_id: 'PRT-019', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-127', asset_id: 'AST-043', part_id: 'PRT-020', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-128', asset_id: 'AST-044', part_id: 'PRT-047', consumption_type: 'Wear/Consumable', qty_per_pm: 4 },
  { asset_part_map_id: 'APM-129', asset_id: 'AST-045', part_id: 'PRT-034', consumption_type: 'Wear/Consumable', qty_per_pm: 5 },
  { asset_part_map_id: 'APM-130', asset_id: 'AST-045', part_id: 'PRT-035', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-131', asset_id: 'AST-045', part_id: 'PRT-036', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-132', asset_id: 'AST-046', part_id: 'PRT-039', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-133', asset_id: 'AST-046', part_id: 'PRT-040', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-134', asset_id: 'AST-047', part_id: 'PRT-024', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-135', asset_id: 'AST-047', part_id: 'PRT-025', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-136', asset_id: 'AST-047', part_id: 'PRT-026', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-137', asset_id: 'AST-048', part_id: 'PRT-029', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-138', asset_id: 'AST-048', part_id: 'PRT-030', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-139', asset_id: 'AST-048', part_id: 'PRT-031', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-140', asset_id: 'AST-049', part_id: 'PRT-043', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-141', asset_id: 'AST-049', part_id: 'PRT-044', consumption_type: 'Wear/Consumable', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-142', asset_id: 'AST-050', part_id: 'PRT-045', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
  { asset_part_map_id: 'APM-143', asset_id: 'AST-050', part_id: 'PRT-046', consumption_type: 'Preventive Maintenance', qty_per_pm: 1 },
];

const workOrders = [
  { work_order_id: 'WO-2601', work_order_name: 'Prepreg Freezer TC-01 Quarterly Temperature Calibration', asset_id: 'AST-001', opened_date: '2026-01-12', scheduled_date: '2026-01-12', closed_date: '2026-01-12', technician_id: 'TECH-001', status: 'Closed', priority: 'Low', issue: 'Quarterly PM calibration due for freezer temperature monitoring loop', resolution: 'Calibrated RTD against certified reference; freezer returned to validated state', part_cost_usd: 180, labor_hours: 2.0 },
  { work_order_id: 'WO-2602', work_order_name: 'CNC Ply Cutter TC-01 Blade Cartridge Change', asset_id: 'AST-002', opened_date: '2026-01-17', scheduled_date: '2026-01-17', closed_date: '2026-01-17', technician_id: 'TECH-002', status: 'Closed', priority: 'Medium', issue: 'Knife wear exceeded cut-quality threshold on thick prepreg stacks', resolution: 'Replaced blade cartridge, resurfaced underlay, and verified cut accuracy', part_cost_usd: 640, labor_hours: 3.5 },
  { work_order_id: 'WO-2603', work_order_name: 'Laser Ply Projection Station TC-01 Optical Calibration', asset_id: 'AST-003', opened_date: '2026-01-21', scheduled_date: '2026-01-21', closed_date: '2026-01-21', technician_id: 'TECH-003', status: 'Closed', priority: 'Low', issue: 'Monthly optical drift check due', resolution: 'Re-zeroed projector coordinates and passed projection accuracy test', part_cost_usd: 120, labor_hours: 1.5 },
  { work_order_id: 'WO-2604', work_order_name: 'Vacuum Debulk Station TC-01 Pump Oil Service', asset_id: 'AST-005', opened_date: '2026-01-26', scheduled_date: '2026-01-26', closed_date: '2026-01-26', technician_id: 'TECH-004', status: 'Closed', priority: 'Low', issue: 'PM interval reached for vacuum pump oil and filters', resolution: 'Changed oil and filters; leak-down test passed', part_cost_usd: 210, labor_hours: 2.0 },
  { work_order_id: 'WO-2605', work_order_name: 'Bladder Molding Press TC-01 Platen Alignment Check', asset_id: 'AST-006', opened_date: '2026-01-29', scheduled_date: '2026-01-29', closed_date: '2026-01-29', technician_id: 'TECH-005', status: 'Closed', priority: 'Medium', issue: 'Preventive alignment verification after mold family changeover', resolution: 'Shimmed upper platen and confirmed clamp parallelism within spec', part_cost_usd: 340, labor_hours: 3.0 },
  { work_order_id: 'WO-2606', work_order_name: 'CNC Ply Cutter TC-02 Vacuum Hold-Down Fluctuation', asset_id: 'AST-008', opened_date: '2026-02-24', scheduled_date: '2026-02-24', closed_date: null, technician_id: 'TECH-002', status: 'In Progress', priority: 'High', issue: 'Vacuum hold-down drops intermittently on zone 3 causing occasional ply shift', resolution: 'Temporary hose swap completed; manifold filter and valve kit on order', part_cost_usd: 420, labor_hours: 4.5 },
  { work_order_id: 'WO-2607', work_order_name: 'Trim Router Cell TC-01 Spindle Failure', asset_id: 'AST-014', opened_date: '2026-03-04', scheduled_date: '2026-03-04', closed_date: null, technician_id: 'TECH-006', status: 'Open', priority: 'Critical', issue: 'Spindle trips under load and emits bearing noise during trim path entry', resolution: 'Cell locked out; awaiting replacement spindle cartridge and alignment service', part_cost_usd: 3850, labor_hours: 6.0 },
  { work_order_id: 'WO-2608', work_order_name: 'Ultrasonic NDT Scanner TC-01 Calibration Drift', asset_id: 'AST-016', opened_date: '2026-03-10', scheduled_date: '2026-03-12', closed_date: null, technician_id: 'TECH-009', status: 'Scheduled', priority: 'High', issue: 'Reference block readings drifted 1.8 percent from baseline during daily check', resolution: 'OEM recalibration booked; scanner restricted to non-release use until completion', part_cost_usd: 560, labor_hours: 1.0 },
  { work_order_id: 'WO-2609', work_order_name: 'CMM QC Station TC-01 Annual Recertification', asset_id: 'AST-017', opened_date: '2026-02-03', scheduled_date: '2026-02-03', closed_date: '2026-02-03', technician_id: 'TECH-001', status: 'Closed', priority: 'Low', issue: 'Annual metrology recertification due', resolution: 'Probe offsets updated and recertification completed successfully', part_cost_usd: 275, labor_hours: 2.5 },
  { work_order_id: 'WO-2610', work_order_name: 'Bond Dispensing Robot TC-01 Nozzle Clog and Purge', asset_id: 'AST-018', opened_date: '2026-02-06', scheduled_date: '2026-02-06', closed_date: '2026-02-06', technician_id: 'TECH-007', status: 'Closed', priority: 'Medium', issue: 'Adhesive bead width variation traced to partial static mixer blockage', resolution: 'Purged lines, replaced nozzle, and revalidated shot weight', part_cost_usd: 95, labor_hours: 1.5 },
  { work_order_id: 'WO-2611', work_order_name: 'Prepreg Freezer BO-01 Door Gasket Replacement', asset_id: 'AST-019', opened_date: '2026-01-15', scheduled_date: '2026-01-15', closed_date: '2026-01-15', technician_id: 'TECH-011', status: 'Closed', priority: 'Low', issue: 'Minor frost accumulation indicated door seal wear', resolution: 'Replaced gasket and confirmed stable door seal integrity', part_cost_usd: 240, labor_hours: 2.0 },
  { work_order_id: 'WO-2612', work_order_name: 'Autoclave BO-01 Pressure Transducer Validation', asset_id: 'AST-022', opened_date: '2026-01-31', scheduled_date: '2026-01-31', closed_date: '2026-01-31', technician_id: 'TECH-003', status: 'Closed', priority: 'Medium', issue: 'Pressure readings required verification after software patch', resolution: 'Validated transducer against calibrated standard; no further action needed', part_cost_usd: 210, labor_hours: 2.0 },
  { work_order_id: 'WO-2613', work_order_name: 'Vacuum Debulk Station BO-02 Chamber Lid Seal Leak', asset_id: 'AST-027', opened_date: '2026-03-03', scheduled_date: '2026-03-03', closed_date: null, technician_id: 'TECH-004', status: 'Open', priority: 'High', issue: 'Chamber cannot hold better than -92 kPa for three minutes', resolution: 'Leak localized to lid seal; replacement seal pending delivery', part_cost_usd: 180, labor_hours: 2.5 },
  { work_order_id: 'WO-2614', work_order_name: 'Bladder Molding Press BO-02 Hydraulic Hose Inspection', asset_id: 'AST-028', opened_date: '2026-02-11', scheduled_date: '2026-02-11', closed_date: '2026-02-11', technician_id: 'TECH-005', status: 'Closed', priority: 'Medium', issue: 'Technician observed early hose abrasion near moving guide', resolution: 'Replaced hose and abrasion sleeve; press returned to service', part_cost_usd: 310, labor_hours: 2.5 },
  { work_order_id: 'WO-2615', work_order_name: 'Paint Booth BO-01 Filter Bank Change', asset_id: 'AST-029', opened_date: '2026-02-07', scheduled_date: '2026-02-07', closed_date: '2026-02-07', technician_id: 'TECH-008', status: 'Closed', priority: 'Low', issue: 'Filter differential pressure reached PM threshold', resolution: 'Changed prefilters and final filters; airflow rebalanced', part_cost_usd: 190, labor_hours: 2.0 },
  { work_order_id: 'WO-2616', work_order_name: 'Environmental Test Chamber BO-01 Humidity Instability', asset_id: 'AST-031', opened_date: '2026-03-06', scheduled_date: '2026-03-06', closed_date: null, technician_id: 'TECH-010', status: 'In Progress', priority: 'High', issue: 'Relative humidity overshoots target by up to 8 percent on soak profiles', resolution: 'Control loop retuned; replacement humidity sensor ordered for final fix', part_cost_usd: 440, labor_hours: 3.5 },
  { work_order_id: 'WO-2617', work_order_name: 'CMM QC Station BO-01 Probe Stylus Replacement', asset_id: 'AST-032', opened_date: '2026-02-18', scheduled_date: '2026-02-18', closed_date: '2026-02-18', technician_id: 'TECH-011', status: 'Closed', priority: 'Low', issue: 'Probe stylus wear caused repeatability degradation on BB shell measurements', resolution: 'Installed new stylus and completed repeatability study', part_cost_usd: 225, labor_hours: 1.5 },
  { work_order_id: 'WO-2618', work_order_name: 'Prepreg Freezer AT-01 Defrost Sensor Fault', asset_id: 'AST-034', opened_date: '2026-01-20', scheduled_date: '2026-01-20', closed_date: '2026-01-20', technician_id: 'TECH-006', status: 'Closed', priority: 'Medium', issue: 'Intermittent defrost alarm triggered during overnight shift', resolution: 'Replaced defrost sensor and cleared alarm history', part_cost_usd: 165, labor_hours: 1.5 },
  { work_order_id: 'WO-2619', work_order_name: 'CNC Ply Cutter AT-01 Conveyor Belt Tension Adjust', asset_id: 'AST-035', opened_date: '2026-02-12', scheduled_date: '2026-02-12', closed_date: '2026-02-12', technician_id: 'TECH-002', status: 'Closed', priority: 'Low', issue: 'Material feed skew observed during long-nest runs', resolution: 'Adjusted conveyor tension and verified straight tracking', part_cost_usd: 140, labor_hours: 1.0 },
  { work_order_id: 'WO-2620', work_order_name: 'Laser Ply Projection Station AT-02 Alignment Recovery', asset_id: 'AST-040', opened_date: '2026-02-25', scheduled_date: '2026-02-25', closed_date: '2026-02-25', technician_id: 'TECH-003', status: 'Closed', priority: 'Low', issue: 'Projected ply outline shifted after lens cleaning maintenance', resolution: 'Performed full alignment routine and verified projection overlay', part_cost_usd: 130, labor_hours: 1.5 },
  { work_order_id: 'WO-2621', work_order_name: 'Bladder Molding Press AT-02 Hydraulic Manifold Leak', asset_id: 'AST-043', opened_date: '2026-03-08', scheduled_date: '2026-03-08', closed_date: null, technician_id: 'TECH-005', status: 'Open', priority: 'Critical', issue: 'Hydraulic fluid leak found at manifold block during warm-up cycle', resolution: 'Press locked out; seal kit and pressure-test plan pending execution', part_cost_usd: 1280, labor_hours: 5.0 },
  { work_order_id: 'WO-2622', work_order_name: 'Adhesive Dispensing Robot AT-01 Metering Calibration', asset_id: 'AST-045', opened_date: '2026-02-14', scheduled_date: '2026-02-14', closed_date: '2026-02-14', technician_id: 'TECH-007', status: 'Closed', priority: 'Medium', issue: 'Shot weight drift detected during in-process adhesive audit', resolution: 'Recalibrated metering pumps and confirmed dispense mass capability', part_cost_usd: 260, labor_hours: 2.0 },
  { work_order_id: 'WO-2623', work_order_name: 'Ultrasonic NDT Scanner AT-01 Couplant Pump PM', asset_id: 'AST-048', opened_date: '2026-02-09', scheduled_date: '2026-02-09', closed_date: '2026-02-09', technician_id: 'TECH-009', status: 'Closed', priority: 'Low', issue: 'Scheduled PM due for couplant delivery system', resolution: 'Replaced diaphragm and restored stable couplant flow', part_cost_usd: 110, labor_hours: 1.0 },
  { work_order_id: 'WO-2624', work_order_name: 'Air Compressor Plant AT-01 High Discharge Temperature', asset_id: 'AST-049', opened_date: '2026-03-07', scheduled_date: '2026-03-07', closed_date: null, technician_id: 'TECH-006', status: 'Open', priority: 'High', issue: 'Discharge temperature peaked at 104C under afternoon load', resolution: 'Temporary load shedding implemented; cooler inspection and belt check pending', part_cost_usd: 360, labor_hours: 3.0 },
  { work_order_id: 'WO-2625', work_order_name: 'Process Water Chiller AT-01 Condenser Cleaning', asset_id: 'AST-050', opened_date: '2026-02-22', scheduled_date: '2026-02-22', closed_date: '2026-02-22', technician_id: 'TECH-010', status: 'Closed', priority: 'Medium', issue: 'Condenser fouling reduced cooling efficiency during press-heavy schedule', resolution: 'Cleaned condenser coil and restored normal approach temperature', part_cost_usd: 230, labor_hours: 2.0 },
  { work_order_id: 'WO-2626', work_order_name: 'Cure Oven BO-01 Door Seal PM', asset_id: 'AST-030', opened_date: '2026-01-28', scheduled_date: '2026-01-28', closed_date: '2026-01-28', technician_id: 'TECH-008', status: 'Closed', priority: 'Low', issue: 'Routine PM indicated early seal compression set', resolution: 'Replaced door seal and confirmed thermal uniformity', part_cost_usd: 150, labor_hours: 1.5 },
  { work_order_id: 'WO-2627', work_order_name: 'Dust Collection System BO-01 Collector Bag Replacement', asset_id: 'AST-033', opened_date: '2026-02-27', scheduled_date: '2026-02-27', closed_date: '2026-02-27', technician_id: 'TECH-004', status: 'Closed', priority: 'Low', issue: 'Collector bags nearing pressure drop limit after trim-heavy week', resolution: 'Replaced bags and cleaned hopper discharge', part_cost_usd: 190, labor_hours: 2.0 },
  { work_order_id: 'WO-2628', work_order_name: 'Drill & Ream Cell TC-01 Spindle Runout Verification', asset_id: 'AST-015', opened_date: '2026-02-05', scheduled_date: '2026-02-05', closed_date: '2026-02-05', technician_id: 'TECH-001', status: 'Closed', priority: 'Low', issue: 'Operator flagged possible chatter on bottom bracket finish cut', resolution: 'Runout measured within spec; issue traced to worn reamer and corrected', part_cost_usd: 205, labor_hours: 2.0 },
  { work_order_id: 'WO-2629', work_order_name: 'Autoclave TC-01 Thermocouple Replacement', asset_id: 'AST-013', opened_date: '2026-02-16', scheduled_date: '2026-02-16', closed_date: '2026-02-16', technician_id: 'TECH-003', status: 'Closed', priority: 'Medium', issue: 'One tool thermocouple channel showed intermittent dropout', resolution: 'Replaced harness and passed temperature mapping check', part_cost_usd: 315, labor_hours: 2.5 },
  { work_order_id: 'WO-2630', work_order_name: 'Cure Oven AT-01 Circulation Fan Inspection', asset_id: 'AST-046', opened_date: '2026-02-26', scheduled_date: '2026-02-26', closed_date: '2026-02-26', technician_id: 'TECH-010', status: 'Closed', priority: 'Low', issue: 'Minor airflow imbalance observed across cure rack positions', resolution: 'Cleaned fan housing, checked bearings, and restored balanced airflow', part_cost_usd: 145, labor_hours: 1.5 },
  { work_order_id: 'WO-2631', work_order_name: 'Layup Workstation BO-02 Heated Top Controller Alarm', asset_id: 'AST-026', opened_date: '2026-02-19', scheduled_date: '2026-02-19', closed_date: '2026-02-19', technician_id: 'TECH-011', status: 'Will Not Fix', priority: 'Low', issue: 'Operator reported intermittent controller alarm that could not be reproduced', resolution: 'No hardware fault found; operator retrained on startup sequence and ticket closed', part_cost_usd: 0, labor_hours: 1.0 },
  { work_order_id: 'WO-2632', work_order_name: 'Bond Prep Abrasive Cell AT-01 Extraction Brush Wear', asset_id: 'AST-044', opened_date: '2026-02-21', scheduled_date: '2026-02-21', closed_date: '2026-02-21', technician_id: 'TECH-008', status: 'Closed', priority: 'Low', issue: 'Brush strip wear reduced dust capture at bond-prep edge', resolution: 'Replaced extraction brush strip and verified capture performance', part_cost_usd: 90, labor_hours: 1.0 },
  { work_order_id: 'WO-2633', work_order_name: 'Prepreg Freezer TC-02 Quarterly Temperature Calibration', asset_id: 'AST-007', opened_date: '2026-03-18', scheduled_date: '2026-03-18', closed_date: null, technician_id: 'TECH-001', status: 'Scheduled', priority: 'Low', issue: 'Quarterly calibration window reached for secondary freezer', resolution: 'Planned calibration not yet executed', part_cost_usd: 180, labor_hours: 1.5 },
  { work_order_id: 'WO-2634', work_order_name: 'Bladder Molding Press TC-02 Hydraulic Oil Sampling', asset_id: 'AST-012', opened_date: '2026-02-01', scheduled_date: '2026-02-01', closed_date: '2026-02-01', technician_id: 'TECH-005', status: 'Closed', priority: 'Low', issue: 'Scheduled oil condition check due for press hydraulic system', resolution: 'Sample within limits; filters retained and next sample scheduled', part_cost_usd: 120, labor_hours: 1.0 },
];

const workOrderParts = [
  { work_order_part_id: 'WOP-001', work_order_id: 'WO-2601', part_id: 'PRT-002', qty_used: 1 },
  { work_order_part_id: 'WOP-002', work_order_id: 'WO-2601', part_id: 'PRT-001', qty_used: 1 },
  { work_order_part_id: 'WOP-003', work_order_id: 'WO-2602', part_id: 'PRT-005', qty_used: 1 },
  { work_order_part_id: 'WOP-004', work_order_id: 'WO-2602', part_id: 'PRT-007', qty_used: 1 },
  { work_order_part_id: 'WOP-005', work_order_id: 'WO-2603', part_id: 'PRT-010', qty_used: 1 },
  { work_order_part_id: 'WOP-006', work_order_id: 'WO-2604', part_id: 'PRT-013', qty_used: 1 },
  { work_order_part_id: 'WOP-007', work_order_id: 'WO-2604', part_id: 'PRT-014', qty_used: 2 },
  { work_order_part_id: 'WOP-008', work_order_id: 'WO-2605', part_id: 'PRT-016', qty_used: 1 },
  { work_order_part_id: 'WOP-009', work_order_id: 'WO-2605', part_id: 'PRT-017', qty_used: 1 },
  { work_order_part_id: 'WOP-010', work_order_id: 'WO-2606', part_id: 'PRT-005', qty_used: 0 },
  { work_order_part_id: 'WOP-011', work_order_id: 'WO-2606', part_id: 'PRT-007', qty_used: 0 },
  { work_order_part_id: 'WOP-012', work_order_id: 'WO-2607', part_id: 'PRT-024', qty_used: 0 },
  { work_order_part_id: 'WOP-013', work_order_id: 'WO-2608', part_id: 'PRT-029', qty_used: 0 },
  { work_order_part_id: 'WOP-014', work_order_id: 'WO-2609', part_id: 'PRT-032', qty_used: 1 },
  { work_order_part_id: 'WOP-015', work_order_id: 'WO-2610', part_id: 'PRT-034', qty_used: 1 },
  { work_order_part_id: 'WOP-016', work_order_id: 'WO-2610', part_id: 'PRT-036', qty_used: 1 },
  { work_order_part_id: 'WOP-017', work_order_id: 'WO-2611', part_id: 'PRT-002', qty_used: 1 },
  { work_order_part_id: 'WOP-018', work_order_id: 'WO-2611', part_id: 'PRT-001', qty_used: 1 },
  { work_order_part_id: 'WOP-019', work_order_id: 'WO-2612', part_id: 'PRT-023', qty_used: 1 },
  { work_order_part_id: 'WOP-020', work_order_id: 'WO-2612', part_id: 'PRT-022', qty_used: 1 },
  { work_order_part_id: 'WOP-021', work_order_id: 'WO-2613', part_id: 'PRT-013', qty_used: 0 },
  { work_order_part_id: 'WOP-022', work_order_id: 'WO-2614', part_id: 'PRT-016', qty_used: 1 },
  { work_order_part_id: 'WOP-023', work_order_id: 'WO-2614', part_id: 'PRT-017', qty_used: 1 },
  { work_order_part_id: 'WOP-024', work_order_id: 'WO-2615', part_id: 'PRT-037', qty_used: 1 },
  { work_order_part_id: 'WOP-025', work_order_id: 'WO-2616', part_id: 'PRT-041', qty_used: 0 },
  { work_order_part_id: 'WOP-026', work_order_id: 'WO-2617', part_id: 'PRT-032', qty_used: 1 },
  { work_order_part_id: 'WOP-027', work_order_id: 'WO-2618', part_id: 'PRT-002', qty_used: 1 },
  { work_order_part_id: 'WOP-028', work_order_id: 'WO-2618', part_id: 'PRT-001', qty_used: 1 },
  { work_order_part_id: 'WOP-029', work_order_id: 'WO-2619', part_id: 'PRT-005', qty_used: 1 },
  { work_order_part_id: 'WOP-030', work_order_id: 'WO-2619', part_id: 'PRT-007', qty_used: 1 },
  { work_order_part_id: 'WOP-031', work_order_id: 'WO-2620', part_id: 'PRT-010', qty_used: 1 },
  { work_order_part_id: 'WOP-032', work_order_id: 'WO-2621', part_id: 'PRT-016', qty_used: 0 },
  { work_order_part_id: 'WOP-033', work_order_id: 'WO-2622', part_id: 'PRT-035', qty_used: 1 },
  { work_order_part_id: 'WOP-034', work_order_id: 'WO-2623', part_id: 'PRT-029', qty_used: 1 },
  { work_order_part_id: 'WOP-035', work_order_id: 'WO-2623', part_id: 'PRT-031', qty_used: 1 },
  { work_order_part_id: 'WOP-036', work_order_id: 'WO-2624', part_id: 'PRT-043', qty_used: 0 },
  { work_order_part_id: 'WOP-037', work_order_id: 'WO-2625', part_id: 'PRT-045', qty_used: 1 },
  { work_order_part_id: 'WOP-038', work_order_id: 'WO-2626', part_id: 'PRT-039', qty_used: 1 },
  { work_order_part_id: 'WOP-039', work_order_id: 'WO-2627', part_id: 'PRT-042', qty_used: 1 },
  { work_order_part_id: 'WOP-040', work_order_id: 'WO-2628', part_id: 'PRT-027', qty_used: 1 },
  { work_order_part_id: 'WOP-041', work_order_id: 'WO-2629', part_id: 'PRT-023', qty_used: 1 },
  { work_order_part_id: 'WOP-042', work_order_id: 'WO-2629', part_id: 'PRT-022', qty_used: 1 },
  { work_order_part_id: 'WOP-043', work_order_id: 'WO-2630', part_id: 'PRT-039', qty_used: 1 },
  { work_order_part_id: 'WOP-044', work_order_id: 'WO-2632', part_id: 'PRT-047', qty_used: 4 },
  { work_order_part_id: 'WOP-045', work_order_id: 'WO-2633', part_id: 'PRT-002', qty_used: 0 },
  { work_order_part_id: 'WOP-046', work_order_id: 'WO-2634', part_id: 'PRT-016', qty_used: 1 },
  { work_order_part_id: 'WOP-047', work_order_id: 'WO-2634', part_id: 'PRT-017', qty_used: 1 },
];

// ─── Lookup Maps ──────────────────────────────────────────────────────────────

const locMap = Object.fromEntries(locations.map((l) => [l.location_id, l]));
const lineMap = Object.fromEntries(assemblyLines.map((l) => [l.line_id, l]));
const assetMap = Object.fromEntries(assets.map((a) => [a.asset_id, a]));
const techMap = Object.fromEntries(technicians.map((t) => [t.technician_id, t]));
const partMap = Object.fromEntries(parts.map((p) => [p.part_id, p]));

// ─── Raw Data Export (for almQueryService) ────────────────────────────────────

export const ALM_DB = {
  locations, assemblyLines, assets, technicians, suppliers, parts,
  inventory, workOrders, workOrderParts, assetPartMap,
  locMap, lineMap, assetMap, techMap, partMap,
};

// ─── Handlers ─────────────────────────────────────────────────────────────────

export const getLocations = (_req, res) => {
  res.json(locations);
};

export const getAssemblyLines = (req, res) => {
  const { locationId } = req.query;
  const result = locationId
    ? assemblyLines.filter((l) => l.location_id === locationId)
    : assemblyLines;
  res.json(result);
};

export const getAssets = (req, res) => {
  const { locationId, lineId, status } = req.query;
  let result = assets;
  if (locationId) result = result.filter((a) => a.location_id === locationId);
  if (lineId) result = result.filter((a) => a.line_id === lineId);
  if (status) result = result.filter((a) => a.status === status);
  res.json(
    result.map((a) => ({
      ...a,
      location_name: locMap[a.location_id]?.location_name,
      line_name: lineMap[a.line_id]?.line_name,
    })),
  );
};

export const getAsset = (req, res) => {
  const asset = assetMap[req.params.id];
  if (!asset) return res.status(404).json({ message: 'Asset not found' });
  const pmParts = assetPartMap
    .filter((m) => m.asset_id === asset.asset_id)
    .map((m) => ({ ...m, part_name: partMap[m.part_id]?.part_name }));
  res.json({
    ...asset,
    location_name: locMap[asset.location_id]?.location_name,
    line_name: lineMap[asset.line_id]?.line_name,
    pm_parts: pmParts,
  });
};

export const getTechnicians = (req, res) => {
  const { locationId } = req.query;
  const result = locationId
    ? technicians.filter((t) => t.home_location_id === locationId)
    : technicians;
  res.json(result);
};

export const getSuppliers = (_req, res) => {
  res.json(suppliers);
};

export const getParts = (req, res) => {
  const { category } = req.query;
  const result = category
    ? parts.filter((p) => p.category === category)
    : parts;
  res.json(result);
};

export const getInventory = (req, res) => {
  const { locationId, partId } = req.query;
  let result = inventory;
  if (locationId) result = result.filter((i) => i.location_id === locationId);
  if (partId) result = result.filter((i) => i.part_id === partId);
  res.json(
    result.map((i) => ({
      ...i,
      part_name: partMap[i.part_id]?.part_name,
      location_name: locMap[i.location_id]?.location_name,
    })),
  );
};

export const getWorkOrders = (req, res) => {
  const { status, priority, assetId, technicianId } = req.query;
  let result = workOrders;
  if (status) result = result.filter((w) => w.status === status);
  if (priority) result = result.filter((w) => w.priority === priority);
  if (assetId) result = result.filter((w) => w.asset_id === assetId);
  if (technicianId) result = result.filter((w) => w.technician_id === technicianId);
  res.json(
    result.map((w) => ({
      ...w,
      asset_name: assetMap[w.asset_id]?.asset_name,
      technician_name: techMap[w.technician_id]?.technician_name,
    })),
  );
};

export const getWorkOrder = (req, res) => {
  const wo = workOrders.find((w) => w.work_order_id === req.params.id);
  if (!wo) return res.status(404).json({ message: 'Work order not found' });
  const partsUsed = workOrderParts
    .filter((p) => p.work_order_id === wo.work_order_id)
    .map((p) => ({ ...p, part_name: partMap[p.part_id]?.part_name }));
  res.json({
    ...wo,
    asset_name: assetMap[wo.asset_id]?.asset_name,
    technician_name: techMap[wo.technician_id]?.technician_name,
    parts_used: partsUsed,
  });
};

// Named exports of raw data arrays and lookup maps — used by dataService.js
// to build dataset rows without duplicating data.
export { assets, technicians, parts, workOrders, locations, inventory, suppliers, locMap, assetMap };

export default {
  getLocations,
  getAssemblyLines,
  getAssets,
  getAsset,
  getTechnicians,
  getSuppliers,
  getParts,
  getInventory,
  getWorkOrders,
  getWorkOrder,
};
