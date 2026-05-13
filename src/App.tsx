/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './screens/onboarding/Welcome';
import ProfileSetup from './screens/onboarding/ProfileSetup';
import CaretakerDetails from './screens/onboarding/CaretakerDetails';
import SetupChoice from './screens/onboarding/SetupChoice';
import PhysicalDetails from './screens/onboarding/PhysicalDetails';
import MedicalBackground from './screens/onboarding/MedicalBackground';
import HospitalDetails from './screens/onboarding/HospitalDetails';
import CustomizeApp from './screens/onboarding/CustomizeApp';
import Dashboard from './screens/Dashboard';
import VoiceAssistant from './screens/VoiceAssistant';
import IncomingCall from './screens/IncomingCall';
import HealthAudit from './screens/HealthAudit';
import Profile from './screens/Profile';
import ReportsList from './screens/reports/ReportsList';
import ReportDetail from './screens/reports/ReportDetail';
import EmergencyAlert from './screens/EmergencyAlert';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/welcome" replace />} />
        
        {/* Onboarding */}
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/setup/profile" element={<ProfileSetup />} />
        <Route path="/setup/caretaker" element={<CaretakerDetails />} />
        <Route path="/setup/choice" element={<SetupChoice />} />
        <Route path="/setup/physical" element={<PhysicalDetails />} />
        <Route path="/setup/medical" element={<MedicalBackground />} />
        <Route path="/setup/hospital" element={<HospitalDetails />} />
        <Route path="/setup/customize" element={<CustomizeApp />} />
        
        {/* Main App */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/voice-assistant" element={<VoiceAssistant />} />
        <Route path="/incoming-call" element={<IncomingCall />} />
        <Route path="/health-audit" element={<HealthAudit />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/reports" element={<ReportsList />} />
        <Route path="/reports/:id" element={<ReportDetail />} />
        <Route path="/emergency" element={<EmergencyAlert />} />
      </Routes>
    </BrowserRouter>
  );
}
