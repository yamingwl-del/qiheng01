import { BrowserRouter, Route, Routes } from 'react-router-dom';

import AppShell from '@/components/AppShell';
import Contact from '@/pages/Contact';
import Home from '@/pages/Home';
import Products from '@/pages/Products';

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
