import React from 'react'
// Temporary adapter to reuse existing Topbar until full refactor
import { Topbar as ExistingTopbar } from '../../pages/Home.jsx'

export default function Navbar(props) {
  return <ExistingTopbar {...props} />
}



