import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewProject from './pages/NewProject';
import LeadsReview from './pages/LeadsReview';
import ExportPage from './pages/ExportPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects/new" element={<NewProject />} />
          <Route path="/projects/:id/leads" element={<LeadsReview />} />
          <Route path="/projects/:id/export" element={<ExportPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
