import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import ParkingSpace from './components/ParkingSpace.jsx'
import SlotDetails from './components/SlotDetails.jsx'
import Entries from './components/Entries.jsx'
import Bills from './components/Bills.jsx'
import Slots from './components/Slots.jsx'
import EntryDetails from './components/EntryDetails.jsx'
import BillDetails from './components/BillDetails.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <ParkingSpace />
      },
      {
        path: 'slots',
        element: <Slots />
      },
      {
        path: 'slots/:slotId',
        element: <SlotDetails />
      },
      {
        path: 'entries',
        element: <Entries />
      }, 
      {
        path: 'entries/:entryId',
        element: <EntryDetails />
      },
      {
        path: 'bills',
        element: <Bills />
      }, 
      {
        path: 'bills/:billId', 
        element: <BillDetails /> 
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
