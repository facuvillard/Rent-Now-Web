import { AbilityBuilder, createMongoAbility, type MongoAbility } from '@casl/ability';
import type { Role } from 'api';

export type Action = 'create' | 'read' | 'update' | 'delete' | 'admin';
export type Subject = 'complejo' | 'reserva' | 'usuario' | 'espacio' | 'ayuda' | 'estadisticas' | 'reporte' | 'valoracion';
export type AppAbility = MongoAbility<[Action, Subject]>;

export function abilityFor(role: Role | undefined) {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);
  if (role === 'ADMIN') {
    can('admin', ['usuario', 'complejo', 'estadisticas']);
  } else if (role === 'OWNER') {
    can(['create', 'read', 'update', 'delete'], ['complejo', 'reserva', 'espacio']);
    can('read', ['ayuda', 'reporte', 'valoracion']);
  }
  return build();
}
