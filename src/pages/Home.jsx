import { useAuth } from '../auth/AuthContext.jsx'
import './home.css'
import { FiHome, FiTruck, FiBox, FiUser, FiBell, FiPlus, FiSearch, FiSliders, FiCamera, FiX } from 'react-icons/fi'
import { useMemo, useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { IngredientsModule } from '../modules/ingredients/index.jsx'
import { RecipesModule } from '../modules/recipes/index.jsx'
import { ItemsModule } from '../modules/items/index.jsx'
import { MenusModule } from '../modules/menus/index.jsx'
import { SupplierModule } from '../modules/supplier/index.jsx'

export function Topbar({ search, onSearch, onOpenFilter, onOpenCreate, notifications, placeholder }) {
  return (
    <div className="topbar">
      <div className="brand">
        <span className="logo">M</span>
        <span className="title">margo f&b manager</span>
      </div>
      <div className="topbar-inner container-1200">
        <div className="search-container">
          <div className="search-icon"><FiSearch /></div>
          <input
            className="search"
            placeholder={placeholder}
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <div className="actions">
          <button className="icon-round" title="Filter" onClick={onOpenFilter}><FiSliders /></button>
          <button className="create-pill" onClick={onOpenCreate}>
            <FiPlus />
            Create
          </button>
          <button className="icon-plain" title="Scan"><FiCamera /></button>
          <button className="icon-plain" title="Notifications">
            <FiBell />
            {notifications > 0 && <span className="badge">{notifications}</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export function Sidebar({ active, onChange, onNavigate }) {
  const items = [
    { key: 'Home', path: '/', icon: <FiHome />, label: 'Home' },
    { key: 'Supplier', path: '/supplier', icon: <FiTruck />, label: 'Supplier' },
    { key: 'Inventory', path: '/inventory', icon: <FiBox />, label: 'Inventory' },
    { key: 'Account', path: '/account', icon: <FiUser />, label: 'Account' },
  ]
  return (
    <aside className="sidebar" role="navigation" aria-label="Sidebar">
      <nav className="nav-menu boxed">
        {items.map(({ key, icon, label, path }) => (
          <button
            key={key}
            className={`nav-item boxed-item ${active === key ? 'is-active' : ''}`}
            onClick={() => { onChange(key); onNavigate(path) }}
            aria-current={active === key ? 'page' : undefined}
          >
            {active === key ? (
              <span className="pill">
                <span className="nav-icon">{icon}</span>
                <span>{label}</span>
              </span>
            ) : (
              <>
                <span className="nav-icon">{icon}</span>
                <span>{label}</span>
              </>
            )}
          </button>
        ))}
      </nav>
    </aside>
  )
}

function Tabs({ active, onChange }) {
  const tabs = ['Ingredients', 'Recipes', 'Items', 'Menus']
  return (
    <div className="tabs container-1200">
      {tabs.map(t => (
        <button
          key={t}
          className={`tab ${active === t ? 'active' : ''}`}
          onClick={() => onChange(t)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

// Modules are now separated under src/modules/**

function FilterPopover({ open, tag, setTag, onClose }) {
  if (!open) return null
  return (
    <div className="overlay" onClick={onClose}>
      <div className="popover" onClick={(e) => e.stopPropagation()}>
        <div className="popover-header">
          <div>Filter</div>
          <button className="icon-plain" onClick={onClose}><FiX /></button>
        </div>
        <label className="field">
          <div className="field-label">Tag</div>
          <select value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="">All</option>
            <option value="Nuts">Nuts</option>
            <option value="Dairy">Dairy</option>
            <option value="Produce">Produce</option>
          </select>
        </label>
        <div className="popover-actions">
          <button className="btn" onClick={onClose}>Apply</button>
        </div>
      </div>
    </div>
  )
}

function CreateModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({ name: '', date: '', price: '', qty: '', tag: 'Nuts' })
  if (!open) return null
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>Create Ingredient</div>
          <button className="icon-plain" onClick={onClose}><FiX /></button>
        </div>
        <div className="modal-body">
          <label className="field"><div className="field-label">Name</div><input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} /></label>
          <label className="field"><div className="field-label">Date</div><input placeholder="YYYY-MM-DD" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} /></label>
          <label className="field"><div className="field-label">Price</div><input value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})} /></label>
          <label className="field"><div className="field-label">Qty</div><input value={form.qty} onChange={(e)=>setForm({...form,qty:e.target.value})} /></label>
          <label className="field"><div className="field-label">Tag</div>
            <select value={form.tag} onChange={(e)=>setForm({...form,tag:e.target.value})}>
              <option>Nuts</option>
              <option>Dairy</option>
              <option>Produce</option>
            </select>
          </label>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={()=>{ onCreate(form); onClose(); }}>Create</button>
        </div>
      </div>
    </div>
  )
}

function DetailDrawer({ item, onClose }) {
  if (!item) return null
  return (
    <div className="overlay" onClick={onClose}>
      <div className="drawer" onClick={(e)=>e.stopPropagation()}>
        <div className="drawer-header">
          <div>{item.name}</div>
          <button className="icon-plain" onClick={onClose}><FiX /></button>
        </div>
        <div className="drawer-body">
          <div><strong>Date:</strong> {item.date}</div>
          <div><strong>Price:</strong> ${item.price}</div>
          <div><strong>Qty:</strong> {item.qty}</div>
          <div><strong>Tag:</strong> {item.tag}</div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState('Home')
  const [activeTab, setActiveTab] = useState('Ingredients')
  const [searchByTab, setSearchByTab] = useState({ Ingredients: '', Recipes: '', Items: '', Menus: '' })
  const [tag, setTag] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [notifications, setNotifications] = useState(0)
  const [detail, setDetail] = useState(null)
  const [ingredients, setIngredients] = useState([
    { name: 'Distilla Pantelleria Amaro', date: '06/24/2025', price: '82.65', qty: '2.900 Bottle', tag: 'Nuts' },
    { name: 'Almonds', date: '09/29/2024', price: '200', qty: '1 bag', tag: 'Nuts' },
    { name: 'Almonds', date: '09/29/2024', price: '200', qty: '1 bag', tag: 'Nuts' },
  ])

  const activeSearch = searchByTab[activeTab] || ''
  const filtered = useMemo(() => {
    const query = activeSearch.trim().toLowerCase()
    return ingredients.filter(it => {
      const matchesText = !query || it.name.toLowerCase().includes(query)
      const matchesTag = !tag || it.tag === tag
      return matchesText && matchesTag
    })
  }, [ingredients, activeSearch, tag])

  const handleCreate = (form) => {
    const newItem = {
      name: form.name || 'New Ingredient',
      date: form.date || new Date().toISOString().slice(0,10),
      price: form.price || '0',
      qty: form.qty || '1 unit',
      tag: form.tag || 'Nuts'
    }
    setIngredients(prev => [newItem, ...prev])
    setNotifications(n => n + 1)
  }

  // Sync sidebar active with current route
  useEffect(() => {
    const path = location.pathname
    if (path === '/supplier') setActive('Supplier')
    else if (path === '/inventory') setActive('Inventory')
    else if (path === '/account') setActive('Account')
    else setActive('Home')
  }, [location.pathname])

  return (
    <div className="home-layout">
      <Topbar
        search={activeSearch}
        onSearch={(val)=> setSearchByTab(prev => ({ ...prev, [activeTab]: val }))}
        onOpenFilter={() => setFilterOpen(true)}
        onOpenCreate={() => setCreateOpen(true)}
        notifications={notifications}
        placeholder={activeTab === 'Ingredients' ? 'Search for Ingredient' : activeTab === 'Recipes' ? 'Search recipe' : activeTab === 'Items' ? 'Search item' : 'Search menu'}
      />
      <div className="content">
        <Sidebar active={active} onChange={setActive} onNavigate={(p)=>navigate(p)} />
        <main className="main">
          <div className="page-header container-1200">
            <h1 className="ingredients-title">{activeTab}</h1>
          </div>
          <Tabs active={activeTab} onChange={setActiveTab} />
          {activeTab === 'Ingredients' && (
            <IngredientsModule data={filtered} onOpenDetail={setDetail} />
          )}
          {activeTab === 'Recipes' && <RecipesModule />}
          {activeTab === 'Items' && <ItemsModule />}
          {activeTab === 'Menus' && <MenusModule />}
          {active === 'Supplier' && activeTab === 'Ingredients' && <SupplierModule />}
        </main>
      </div>
      <FilterPopover open={filterOpen} tag={tag} setTag={setTag} onClose={() => setFilterOpen(false)} />
      <CreateModal open={createOpen} onClose={() => setCreateOpen(false)} onCreate={handleCreate} />
      <DetailDrawer item={detail} onClose={() => setDetail(null)} />
    </div>
  )
} 