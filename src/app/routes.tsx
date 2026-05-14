import { createBrowserRouter, Outlet } from 'react-router';
import { Home } from './pages/Home';
import { Meni } from './pages/Meni';
import { Step1 } from './pages/Step1';
import { Step2 } from './pages/Step2';
import { Step3 } from './pages/Step3';
import { Step4 } from './pages/Step4';
import { Cart } from './pages/Cart';
import { ONama } from './pages/ONama';
import { Kontakt } from './pages/Kontakt';
import { Header } from './components/Header';

const Layout = () => {
  return (
    <>
      <Header />
      {/* Visina kao glavni header (h-14 / sm:h-16) da sadržaj ne ulazi ispod fiksne trake */}
      <div className="h-14 shrink-0 sm:h-16" aria-hidden />
      <Outlet />
    </>
  );
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'meni',
        element: <Meni />,
      },
      {
        path: 'o-nama',
        element: <ONama />,
      },
      {
        path: 'kontakt',
        element: <Kontakt />,
      },
      {
        path: 'korak1',
        element: <Step1 />,
      },
      {
        path: 'korak2',
        element: <Step2 />,
      },
      {
        path: 'korak3',
        element: <Step3 />,
      },
      {
        path: 'korak4',
        element: <Step4 />,
      },
      {
        path: 'korpa',
        element: <Cart />,
      },
    ],
  },
]);