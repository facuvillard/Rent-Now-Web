export const SPACE_TYPES = [
  'Cancha Futbol', 'Cancha Basquet', 'Cancha Handball', 'Cancha Tenis', 'Cancha Paddle',
  'Cancha Hockey', 'Cancha Voley', 'Sala de Juegos', 'Quincho', 'Asador',
];
export const SPACE_STATUSES = ['Disponible', 'Mantenimiento'];
export const TURN_MINUTES = [60, 90, 120];

const SPELLING: Record<string, string> = { Futbol: 'Fútbol', Basquet: 'Básquet', Voley: 'Vóley', Paddle: 'Pádel' };
/** "Cancha Futbol" se guarda así, pero se muestra "Fútbol". */
export const sportName = (type: string) => {
  const name = type.replace(/^Cancha /, '');
  return SPELLING[name] ?? name;
};
