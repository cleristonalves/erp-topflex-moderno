import { Navigate, Route, Routes } from 'react-router-dom';
import { menuCreateRoutes, menuRoutes } from './menu';
import { AppLayout } from '../layouts/AppLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { PlaceholderPage } from '../pages/placeholder/PlaceholderPage';
import { ShadcnTestPage } from '../pages/ui/ShadcnTestPage';

export function AppRoutes() {
  const placeholderRoutes = [...menuRoutes, ...menuCreateRoutes]
    .filter((route) => route.href !== '/dashboard')
    .filter(
      (route, index, items) =>
        items.findIndex((item) => item.href === route.href) === index
    );

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        {placeholderRoutes.map((route) => (
          <Route
            key={route.href}
            path={route.href}
            element={<PlaceholderPage title={route.title} description={route.description} />}
          />
        ))}
        <Route path="/ui-test" element={<ShadcnTestPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<div className="px-8 py-24 text-center">Login</div>} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
