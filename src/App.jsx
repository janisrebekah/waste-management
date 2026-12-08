import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AppLayout from './components/layout/AppLayout';

// Pages
import LoginPage               from './pages/Login/LoginPage';
import DashboardPage           from './pages/Dashboard/DashboardPage';
import WasteDataPage           from './pages/WasteData/WasteDataPage';
import HotspotsPage            from './pages/Hotspots/HotspotsPage';
import BinRecommendationsPage  from './pages/BinRecommendations/BinRecommendationsPage';
import SchedulesPage           from './pages/Schedules/SchedulesPage';
import RoutesPage              from './pages/Routes/RoutesPage';
import GISMapPage              from './pages/GISMap/GISMapPage';
import AnalyticsPage           from './pages/Analytics/AnalyticsPage';
import ReportsPage             from './pages/Reports/ReportsPage';
import SettingsPage            from './pages/Settings/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route path="/dashboard"           element={<DashboardPage />} />
            <Route path="/waste-data"          element={<WasteDataPage />} />
            <Route path="/hotspots"            element={<HotspotsPage />} />
            <Route path="/bin-recommendations" element={<BinRecommendationsPage />} />
            <Route path="/schedules"           element={<SchedulesPage />} />
            <Route path="/routes"              element={<RoutesPage />} />
            <Route path="/gis-map"             element={<GISMapPage />} />
            <Route path="/analytics"           element={<AnalyticsPage />} />
            <Route path="/reports"             element={<ReportsPage />} />
            <Route path="/settings"            element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
