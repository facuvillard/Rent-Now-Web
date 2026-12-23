import { createContext } from 'react';
import { createContextualCan } from '@casl/react';
import { abilityFor, type AppAbility } from './ability';

export const AbilityContext = createContext<AppAbility>(abilityFor(undefined));
export const Can = createContextualCan(AbilityContext.Consumer);
