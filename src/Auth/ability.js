import { Ability, AbilityBuilder } from '@casl/ability';
import * as PERMISSIONS from '../constants/auth/permissions';
import * as ELEMENTS from '../constants/auth/elements';
import * as ROLES from '../constants/auth/roles';

export const ability = new Ability([]);

const definePermissionsfor = (userRole) => {
  const { can, rules } = new AbilityBuilder(Ability);

  switch (userRole) {
    case ROLES.ADMIN_APP: {
      can(PERMISSIONS.ADMIN, ELEMENTS.USUARIO);
      can(PERMISSIONS.ADMIN, ELEMENTS.COMPLEJO);
      can(PERMISSIONS.ADMIN, ELEMENTS.ESTADISTICAS);
      break;
    }
    case ROLES.ADMIN_COMPLEJO: {
      can([PERMISSIONS.CREATE, PERMISSIONS.UPDATE, PERMISSIONS.DELETE, PERMISSIONS.READ], [ELEMENTS.COMPLEJO, ELEMENTS.RESERVA, ELEMENTS.ESPACIO]);
      can([PERMISSIONS.READ], [ELEMENTS.AYUDA]);
      can([PERMISSIONS.READ], [ELEMENTS.REPORTE]);
      can([PERMISSIONS.READ], [ELEMENTS.VALORACION]);
      break;
    }
    case ROLES.ENCARGADO_COMPLEJO: {
      can(PERMISSIONS.READ, ELEMENTS.COMPLEJO);
      can(PERMISSIONS.READ, ELEMENTS.RESERVA);
      break;
    }
    default: {
      break;
    }
  }
  return rules;
};

export function updatePermission(userRoles) {
  const role = Array.isArray(userRoles) && userRoles.length > 0 ? userRoles[0] : 'default';
  ability.update(definePermissionsfor(role));
}

export default ability;
