import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TravelProvider } from '@/context/TravelContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Home } from '@/pages/Home';
import { SearchResults } from '@/pages/SearchResults';
import { FlightDetail } from '@/pages/FlightDetail';
import { Checkout } from '@/pages/Checkout';
import { Dashboard } from '@/pages/Dashboard';
import { Login } from '@/pages/Login';

// Placeholder Pages
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="min-h-screen bg-gray-50 py-12">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{title}</h1>
      <p className="text-gray-600 text-lg">Página em desenvolvimento...</p>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <TravelProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/busca" element={<SearchResults />} />
              <Route path="/voo/:id" element={<FlightDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/minhas-viagens" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<PlaceholderPage title="Página não encontrada" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </TravelProvider>
    </BrowserRouter>
  );
}

export default App;
