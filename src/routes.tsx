import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import CreatePage from './pages/CreatePage/CreatePage';
import PreviewPage from './pages/PreviewPage/PreviewPage';
import MyFormsPage from './pages/MyFormsPage/MyFormsPage';

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/myforms" replace />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/myforms" element={<MyFormsPage />} />
        {/* Catch all route - redirect to my forms */}
        <Route path="*" element={<Navigate to="/myforms" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
