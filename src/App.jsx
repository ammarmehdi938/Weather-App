import { useState, useMemo } from 'react'
import './App.css'
import { Box } from '@mui/material'
import NavBar from './components/navBar'
import SideBar from './components/sideBar'
import { getAppTheme } from './themeProvider/colorTheme'
import { ThemeProvider } from '@mui/material'

function App() {

  const [mode, setMode] = useState('lightMode')
  const theme = useMemo(() => getAppTheme(mode), [mode])


  return (
    <ThemeProvider theme={theme} mode={mode}>
      <Box sx={{
        bgcolor: 'background.default',
        height: '100vh',
        display: 'flex',
        width: '100%'
      }}>
        <SideBar />
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <NavBar mode={mode} setMode={setMode} />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
