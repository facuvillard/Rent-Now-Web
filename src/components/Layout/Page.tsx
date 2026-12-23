import type { ReactNode } from 'react';
import PrivateRoute, { type Permission } from 'auth/PrivateRoute';
import type { Breadcrumb } from 'constants/breadcrumbs';
import LayoutWithSidebar from './WithSidebar/LayoutWithSidebar';
import LayoutWithoutSidebar from './WithoutSidebar/LayoutWithoutSidebar';

interface Props {
  title: string;
  breadcrumbs: Breadcrumb[];
  permission: Permission;
  sidebar?: boolean;
  children: ReactNode;
}

export default function Page({ title, breadcrumbs, permission, sidebar = true, children }: Props) {
  const Layout = sidebar ? LayoutWithSidebar : LayoutWithoutSidebar;
  return (
    <PrivateRoute permission={permission}>
      <Layout title={title} breadcrumbs={breadcrumbs}>{children}</Layout>
    </PrivateRoute>
  );
}
