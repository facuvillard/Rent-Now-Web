import { useContext, type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PermissionDenied from 'components/utils/PermissionDenied/PermissionDenied';
import { LOGIN } from 'constants/routes';
import type { Action, Subject } from './ability';
import { useAuth } from './AuthProvider';
import { AbilityContext } from './can';

export interface Permission {
  action: Action;
  subject: Subject;
}

export default function PrivateRoute({ children, permission }: { children: ReactNode; permission?: Permission }) {
  const { user } = useAuth();
  const ability = useContext(AbilityContext);
  const location = useLocation();
  if (!user) return <Navigate to={LOGIN} state={{ from: location }} replace />;
  if (permission && !ability.can(permission.action, permission.subject)) return <PermissionDenied />;
  return <>{children}</>;
}
