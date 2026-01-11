import Sidebar from './components/SideBar'
import { Outlet } from "react-router-dom";
import './App.css'

function App() {
  return (
    <div className='d-flex vh-100'>
      <div className='w-20'>
        <Sidebar />
      </div>

      <div className='w-80 p-3'>
        <Outlet />
      </div>
    </div>
  )
}

export default App;
