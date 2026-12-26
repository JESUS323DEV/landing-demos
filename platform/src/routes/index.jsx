import { createBrowserRouter } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import DemoPage from '../pages/DemoPage'
import StylePage from '../pages/StylePage'
import LegalPage from '../pages/LegalPage'
import TiendaPage from '../pages/TiendaPage'
import PanelPage from '../pages/PanelPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/estilos/:key',
    element: <StylePage />,
  },
  {
    path: '/demo/:slug/panel',
    element: <PanelPage />,
  },
  {
    path: '/demo/:slug/tienda',
    element: <TiendaPage />,
  },
  {
    path: '/demo/:slug/:pagina',
    element: <LegalPage />,
  },
  {
    path: '/demo/:slug',
    element: <DemoPage />,
  },
  {
    path: '*',
    element: <HomePage />,
  },
])
