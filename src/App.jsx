import { useState } from 'react'
import './App.css'
import { Box } from '@mui/material'
import NavBar from './components/navBar'
import SideBar from './components/sideBar'

function App() {

  return (
    <Box sx={{
      bgcolor: '#44423E',
      height: '100vh',
      display: 'flex',
      width: '100%'
    }}>
      <SideBar />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <NavBar />
      </Box>
    </Box>
  )
}

export default App
