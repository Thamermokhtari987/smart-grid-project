import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { SystemProvider, useSystem } from './context/SystemContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { EmergencyBanner, type EmergencyReason } from './components/layout/EmergencyBanner';

import { OverviewPage } from './pages/OverviewPage';
import { EnergyMonitoringPage } from './pages/EnergyMonitoringPage';
import { ZonesHubPage } from './pages/ZonesHubPage';
import { BatteryPage } from './pages/BatteryPage';
import { EnergyTradingPage } from './pages/EnergyTradingPage';
import { ImpactPage } from './pages/ImpactPage';
import { NewsPage } from './pages/NewsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AlertsPage } from './pages/AlertsPage';

function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isBlackout, survival } = useSystem();
  const [dismissedEmergency, setDismissedEmergency] = useState<EmergencyReason>(null);

  const emergencyReason: EmergencyReason = isBlackout
    ? 'blackout'
    : survival && survival.zone1OnlyHours < 4
      ? 'low-autonomy'
      : null;

  useEffect(() => {
    if (!emergencyReason) setDismissedEmergency(null);
  }, [emergencyReason]);

  const showEmergencyBanner = emergencyReason !== null && dismissedEmergency !== emergencyReason;

  return (
    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#0B111E] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* Top Navigation */}
      <Header sidebarCollapsed={sidebarCollapsed} />

      {/* Banner and page content share one normal-flow column so the alert can
          never overlap the first card or the Zones tab switcher. */}
      <div
        className={`pt-16 transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}
      >
        <EmergencyBanner
          reason={showEmergencyBanner ? emergencyReason : null}
          zone1Hours={survival?.zone1OnlyHours ?? null}
          onDismiss={() => setDismissedEmergency(emergencyReason)}
        />

        {/* Main Page Content */}
        <main className="px-6 sm:px-8 pb-12 pt-6 sm:pt-8">
          <div className="max-w-7xl mx-auto min-w-0">
            <Routes>
              {/* Seven core pages */}
              <Route path="/" element={<OverviewPage />} />
              <Route path="/zones" element={<ZonesHubPage />} />
              <Route path="/batteries" element={<BatteryPage />} />
              <Route path="/market" element={<EnergyTradingPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/settings" element={<SettingsPage />} />

              {/* Dedicated notification history/log page reached from the header bell */}
              <Route path="/notifications" element={<AlertsPage />} />
              <Route path="/logs" element={<AlertsPage />} />

              {/* Kept working, but intentionally hidden from the sidebar */}
              <Route path="/monitoring" element={<EnergyMonitoringPage />} />

              {/* Redirect legacy URLs to their new merged homes */}
              <Route path="/appliances" element={<Navigate to="/zones" replace />} />
              <Route path="/distribution" element={<Navigate to="/zones" replace />} />
              <Route path="/steg" element={<Navigate to="/impact" replace />} />
              <Route path="/savings" element={<Navigate to="/impact" replace />} />
              <Route path="/carbon" element={<Navigate to="/impact" replace />} />
              <Route path="/trading" element={<Navigate to="/market" replace />} />
              <Route path="/simulation" element={<Navigate to="/" replace />} />
              <Route path="/analytics" element={<Navigate to="/" replace />} />
              <Route path="/reports" element={<Navigate to="/impact" replace />} />
              <Route path="/alerts" element={<Navigate to="/notifications" replace />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <SystemProvider>
          <BrowserRouter>
            <MainLayout />
          </BrowserRouter>
        </SystemProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
