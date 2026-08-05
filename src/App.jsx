import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import Dashboard from './pages/Dashboard';
import FleetManagement from './pages/FleetManagement';
import ConsumerRequests from './pages/ConsumerRequests';
import EquipmentDetails from './pages/EquipmentDetails';
import CheckInOut from './pages/CheckInOut';
import Analytics from './pages/Analytics';
import DemandForecast from './pages/DemandForecast';
import Alerts from './pages/Alerts';
import AnomalyDetection from './pages/AnomalyDetection';
import Reports from './pages/Reports';
import './App.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-area">
        <TopBar />
        <main className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/fleet" element={<FleetManagement />} />
            <Route path="/consumer-requests" element={<ConsumerRequests />} />
            <Route path="/equipment/:id" element={<EquipmentDetails />} />
            <Route path="/check-in-out" element={<CheckInOut />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/forecast" element={<DemandForecast />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/anomalies" element={<AnomalyDetection />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ThemeProvider>
  );
}
