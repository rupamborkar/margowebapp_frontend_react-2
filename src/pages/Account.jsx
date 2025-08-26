import { useState, useEffect } from 'react'
import { Topbar, Sidebar } from './Home.jsx'
import './home.css'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Account() {
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState('Account')
  const [search, setSearch] = useState('')

  useEffect(() => {
    setActive('Account')
  }, [location.pathname])

  return (
    <div className="home-layout">
      <Topbar
        search={search}
        onSearch={setSearch}
        onOpenFilter={()=>{}}
        onOpenCreate={()=>{}}
        notifications={0}
        placeholder="Search account"
      />
      <div className="content">
        <Sidebar active={active} onChange={setActive} onNavigate={(p)=>navigate(p)} />
        <main className="main">
          <div className="page-header container-1200">
            <h1 className="ingredients-title">Account</h1>
          </div>
          <div className="container-1200" style={{ padding: '16px 0', color: '#667085' }}>
            Account page content goes here.
          </div>
        </main>
      </div>
    </div>
  )
}



