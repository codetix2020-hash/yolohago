export const BARCELONA_DISTRICTS = [
  'Ciutat Vella',
  'Eixample', 
  'Sants-Montjuïc',
  'Les Corts',
  'Sarrià-Sant Gervasi',
  'Gràcia',
  'Horta-Guinardó',
  'Nou Barris',
  'Sant Andreu',
  'Sant Martí',
] as const;

export type BarcelonaDistrict = typeof BARCELONA_DISTRICTS[number];

