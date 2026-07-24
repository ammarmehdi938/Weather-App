import { useState, useMemo } from 'react'
import './App.css'
import { Box } from '@mui/material'
import NavBar from './components/navBar'
import SideBar from './components/sideBar'
import { getAppTheme } from './themeProvider/colorTheme'
import { ThemeProvider } from '@mui/material'
import MainContent from './components/mainSection'
import { ClassesBasedStyle } from './themeProvider/withStyles'

function App() {

  const [mode, setMode] = useState('lightMode')
  const { classes } = ClassesBasedStyle({ mode })

  const theme = useMemo(() => getAppTheme(mode), [mode])


  return (
    <ThemeProvider theme={theme} mode={mode}>
      <Box sx={{
        bgcolor: 'background.default',
        height: '100vh',
        width: '100vw',
        display: 'flex',
        overflow: 'hidden'
      }}>
        <SideBar />
        <Box sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden'
        }}>
          <NavBar mode={mode} setMode={setMode} />

          <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
            <MainContent />
          </Box>
        </Box>

      </Box>
    </ThemeProvider>
  )
}

export default App
