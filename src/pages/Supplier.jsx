import { useState, useEffect } from 'react'
import { Topbar, Sidebar } from './Home.jsx'
import './home.css'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Supplier() {
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState('Supplier')
  const [search, setSearch] = useState('')


  //new 

  useEffect(() => {
    setActive('Supplier')
  }, [location.pathname])

  return (
    <div className="home-layout">
      <Topbar
        search={search}
        onSearch={setSearch}
        onOpenFilter={()=>{}}
        onOpenCreate={()=>{}}
        notifications={0}
        placeholder="Search supplier"
      />
      <div className="content">
        <Sidebar active={active} onChange={setActive} onNavigate={(p)=>navigate(p)} />
        <main className="main">
          <div className="page-header container-1200">
            <h1 className="ingredients-title">Supplier</h1>
          </div>
          <div className="container-1200" style={{ padding: '16px 0', color: '#667085' }}>
            Supplier page content goes here.
          </div>
        </main>
      </div>
    </div>
  )
}



