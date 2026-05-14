import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { OrderProvider } from './context/OrderContext';
import { router } from './routes';
import { Toaster } from './components/ui/sonner';

export default function App() {
  useEffect(() => {
    // Set viewport for proper mobile rendering
    let viewport = document.querySelector('meta[name="viewport"]');
    if (!viewport) {
      viewport = document.createElement('meta');
      viewport.setAttribute('name', 'viewport');
      document.head.appendChild(viewport);
    }
    viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no');
  }, []);

  return (
    <OrderProvider>
      <RouterProvider router={router} />
      <Toaster />
    </OrderProvider>
  );
}