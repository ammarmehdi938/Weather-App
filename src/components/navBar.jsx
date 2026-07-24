import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Typography, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useState } from 'react';

const NavBar = ({ mode, setMode }) => {

    const handleMode = () => {
        setMode((prev) => (prev === 'lightMode' ? 'darkMode' : 'lightMode'))
    }
    return (
        <Box sx={{
            background: 'linear-gradient(180deg, background.default 0%, background.default 100%)',
            borderBottom: '1px solid #282828',
            color: 'text,primary',
            display: 'flex',
            alignItems: 'center',
            p: '16px 24px',
            justifyContent: 'space-between',
            width: '100%',
            boxSizing: 'border-box',
        }}>
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
            }}>
                <LocationOnIcon sx={{ color: 'text.primary' }} />

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    ml: 0.5,
                }}>
                    <Typography sx={{
                        fontSize: '18px',
                        fontWeight: '500',
                        color: 'text.primary'
                    }}>
                        Brooklyn, New York, USA
                    </Typography>
                    <Typography sx={{
                        color: 'text.secondary',
                        fontSize: '15px'
                    }}>
                        Friday, January 4
                    </Typography>
                </Box>
            </Box>
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2
            }}>
                <Box sx={{
                    bgcolor: 'background.paper',
                    height: '40px', width: '40px', borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: '1px solid #383838',
                    color: 'text.primary'
                }}>
                    <SearchIcon />
                </Box>
                < IconButton
                    onClick={handleMode}
                    sx={{
                        width: '40px',
                        height: '40px',
                        border: '1px solid #383838',
                        borderRadius: '50%',
                        transition: 'all 0.2s ease',
                        color: 'text.secondary',
                        background: 'transparent'
                    }}
                >
                    {mode === 'lightMode' ? <DarkModeOutlinedIcon variant sx={{ fontSize: '18px' }} /> : <LightModeOutlinedIcon sx={{ fontSize: '18px' }} />}
                </IconButton >
            </Box>
        </Box>
    );
};

export default NavBar;