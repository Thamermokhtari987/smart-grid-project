type Translator = (key: string, options?: any) => string;

const seedNameKeys: Record<string, string> = {
  // Zones
  'Critical Zone': 'seed_zone_1',
  'High Priority Zone': 'seed_zone_2',
  'Medium Priority Zone': 'seed_zone_3',
  'Low Priority Zone': 'seed_zone_4',

  // Batteries
  'Battery 1 (Primary High-Cap)': 'seed_battery_1',
  'Battery 2 (Secondary Storage)': 'seed_battery_2',
  'Battery 3 (Auxiliary Buffer)': 'seed_battery_3',

  // Appliances
  'Medical Monitoring & Oxygen Station': 'seed_appliance_1',
  'Commercial Vaccine Refrigerator': 'seed_appliance_2',
  'Critical Telemetry & Server Rack': 'seed_appliance_3',
  'Emergency LED Lighting Array': 'seed_appliance_4',
  'Computer Workstations (Cluster A)': 'seed_appliance_5',
  'Inverter Office Air Conditioning': 'seed_appliance_6',
  'Production Laser Printing Hub': 'seed_appliance_7',
  'Commercial Induction Kitchen Stove': 'seed_appliance_8',
  'High-Efficiency Heat Pump Water Heater': 'seed_appliance_9',
  'Eco Industrial Washing Machine': 'seed_appliance_10',
  'Lounge 75" Smart Display & Audio': 'seed_appliance_11',
  'Swimming Pool Circulation & Filter Pump': 'seed_appliance_12',
  'Garden Architectural Lighting System': 'seed_appliance_13',
  'Garage EV Auxiliary Trickle Charger': 'seed_appliance_14',

  // Appliance categories
  Medical: 'seed_category_medical',
  Cooling: 'seed_category_cooling',
  Computing: 'seed_category_computing',
  Lighting: 'seed_category_lighting',
  Appliances: 'seed_category_appliances',
  Kitchen: 'seed_category_kitchen',
  Outdoor: 'seed_category_outdoor',

  // Maintenance conditions
  Excellent: 'condition_excellent',
  Good: 'condition_good',
  Fair: 'condition_fair',
  Poor: 'condition_poor',

  // STEG tariff plans
  'Grille Tarifaire STEG Officielle Basse Tension (2024-2025)': 'seed_tariff_2024',
  'Ancienne Grille STEG Basse Tension (Avant Mai 2022)': 'seed_tariff_2019',
};

/**
 * Translate the seeded entity names without overriding names customized by the user.
 */
export const localizedEntityName = (name: string | undefined, t: Translator): string => {
  if (!name) return '';
  const key = seedNameKeys[name];
  if (!key) return name;
  const translated = t(key);
  return translated === key ? name : translated;
};
