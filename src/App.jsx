import './App.css'
import Home from './components/Home';

import { createBrowserRouter, RouterProvider } from 'react-router';
import Root from './components/layouts/Root';
import Discover from './components/Discover';
import About from './components/About';
import Mission from './components/Mission';

function App() {
    const router = createBrowserRouter([
      {
        path: '/',
        element: <Root />,
        errorElement: <h1>This is The error page</h1>,
        children: [
          {index: true, element: <Home />},
          {
            path: '/discover', 
            element: <Discover />,
            children: [
              {path: ':animalName', element: <Discover />}
            ]
          },
          {path: '/mission', element: <Mission />},
          {path: '/about', element: <About />}
        ]
      }
    ])

    return (
      <RouterProvider router={router} />
    ) 
}

export default App
