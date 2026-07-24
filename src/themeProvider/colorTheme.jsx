import { createTheme } from '@mui/material/styles';

export const getAppTheme = (mode) =>
    createTheme({
        palette: {
            mode: mode === 'darkMode' ? 'dark' : 'light',

            ...(mode === 'darkMode'
                ? {
                    text: { primary: "#FAFDFD", secondary: '#969A9B' },
                    background: { default: '#232120', paper: '#1c1c1e' }
                } : {
                    text: { primary: "#1c1a17", secondary: '#706b64' },
                    background: { default: '#f3f2f0', paper: '#e5e3e0' },
                }
            )
        }
    });