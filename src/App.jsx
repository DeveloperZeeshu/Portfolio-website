import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import {Home} from './pages/Home'
import {About} from './pages/About'
import {Skills} from './pages/Skills'
import {Projects} from './pages/Projects'
import {Resume} from './pages/Resume'
import {Contact} from './pages/Contact'
import AppLayout from './components/layout/AppLayout';
import { ErrorPage } from './pages/ErrorPage'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/about',
          element: <About />
        },
        {
          path: '/skills',
          element: <Skills />
        },
        {
          path: '/projects',
          element: <Projects />
        },
        {
          path: '/resume',
          element: <Resume />
        },
        {
          path: '/contact',
          element: <Contact />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />
}

export default App

