import React from 'react'
import { useNavigate } from 'react-router-dom'

function Sidebar() {

    const navigate=useNavigate();

    return (
        <div className='m-3'>
            <div className='position-fixed d-flex flex-column gap-4'>
                <img className='logo-text' src='src/assets/urbanpark_textlogo.png' alt=''></img>
                <span onClick={()=>navigate('/')}><i className="bi bi-house-door me-2"></i>Home</span>
                <span onClick={()=>navigate('/slots')}><i className="bi bi-car-front-fill me-2"></i>Slots</span>
                <span onClick={()=>navigate('/entries')}><i className="bi bi-pencil-square me-2"></i>Entries</span>
                <span onClick={()=>navigate('/bills')}><i className="bi bi-receipt me-2"></i>Bills</span>
            </div>
        </div>

    )
}

export default Sidebar