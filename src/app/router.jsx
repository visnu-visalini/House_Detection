import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppShell from '../layout/AppShell';
import AgentDashboardPage from '../pages/AgentDashboardPage';
import AIAnalysisResultsPage from '../pages/AIAnalysisResultsPage';
import CustomerHomePage from '../pages/CustomerHomePage';
import LandingPage from '../pages/LandingPage';
import LoginPage from '../pages/LoginPage';
import PropertyDetailsPage from '../pages/PropertyDetailsPage';
import SearchResultsPage from '../pages/SearchResultsPage';
import UploadPropertyPage from '../pages/UploadPropertyPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/customer" element={<CustomerHomePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/property/:propertyId" element={<PropertyDetailsPage />} />
          <Route path="/agent" element={<AgentDashboardPage />} />
          <Route path="/agent/upload" element={<UploadPropertyPage />} />
          <Route path="/agent/analysis" element={<AIAnalysisResultsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
