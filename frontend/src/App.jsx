import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage    from './pages/HomePage';
import SearchPage  from './pages/SearchPage';
import DetailsPage from './pages/DetailsPage';
import SuccessPage from './pages/SuccessPage';
import FailurePage from './pages/FailurePage';
import './styles/App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"        element={<HomePage />}    />
        <Route path="/search"  element={<SearchPage />}  />
        <Route path="/details" element={<DetailsPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/failure" element={<FailurePage />} />
      </Routes>
    </BrowserRouter>
  );
}