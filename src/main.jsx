import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'

import store from './redux/store'

import App from './App.jsx'
import About from './pages/About.jsx'
import Contatti from './pages/Contatti.jsx'
import Cards from './pages/Cards.jsx'
import Card from './pages/Card.jsx'
import CardsChildren from './pages/CardsChildren.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Cards />,
  },
  {
    path:"/about",
    element: <About />,
  },
  {
    path:"/contatti",
    element: <Contatti />,
  },
  {
    path:"/cards",
    element: <Cards />,
  },
  {
    path:"/cards/:cardID",
    element: <Card />,
  },
  {
    path:"/cards-children",
    element: <CardsChildren />,
    children:[
      {
        path: ":cardID",
        element: <Card />
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
)