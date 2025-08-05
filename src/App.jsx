import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Sidebar from './components/custom/Sidebar';
import Therapist from './components/custom/Therapist';
import Treatments from './components/custom/Treatments';
import Customers from './components/custom/Customers';
import Appointments from './components/custom/Appointments';

import { Toaster } from 'sonner';
// Create a QueryClient instance
const queryClient = new QueryClient();

function App() {
  return (
    // Wrap the app in QueryClientProvider
    <QueryClientProvider client={queryClient}>
     <Toaster
        richColors
        position="top-right"
        toastOptions={{
          style: { fontSize: '16px', padding: '16px' },
          success: { icon: '✅', style: { fontWeight: 'bold' } },
          error: { icon: '❌', style: { fontWeight: 'bold' } },
        }}
      />
      <BrowserRouter>
        <div className="flex">
          <Sidebar />
          <div className="flex-1 p-4">
            <Routes>
              <Route path="/therapist" element={<Therapist />} />
              <Route path="/treatments" element={<Treatments />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/customers" element={ <Customers />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;