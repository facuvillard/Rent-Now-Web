import { AbilityBuilder, createMongoAbility, type MongoAbility } from '@casl/ability';
import type { Role } from 'api';

export type Action = 'create' | 'read' | 'update' | 'delete' | 'admin';
export type Subject = 'complejo' | 'reserva' | 'usuario' | 'espacio';
export type AppAbility = MongoAbility<[Action, Subject]>;

export function abilityFor(role: Role | undefined) {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);
  if (role === 'ADMIN') {
    can('admin', ['usuario', 'complejo']);
  } else if (role === 'OWNER') {
    can(['create', 'read', 'update', 'delete'], ['complejo', 'reserva', 'espacio']);
  }
  return build();
}
