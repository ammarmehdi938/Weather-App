import { Box, Avatar, IconButton } from "@mui/material"
import HomeIcon from '@mui/icons-material/Home';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SettingsTwoToneIcon from '@mui/icons-material/SettingsTwoTone';
import SignalCellularAltSharpIcon from '@mui/icons-material/SignalCellularAltSharp';
import LocationDisabledRoundedIcon from '@mui/icons-material/LocationDisabledRounded';
import { useState } from "react";
const SideBar = () => {

    const [selectedList, setSelectedList] = useState('home')

    const LiItems = [
        { id: 'home', icon: HomeIcon },
        { id: 'location', icon: LocationOnIcon },
        { id: 'location-disabled', icon: LocationDisabledRoundedIcon },
        { id: 'signal', icon: SignalCellularAltSharpIcon },
        { id: 'settings', icon: SettingsTwoToneIcon },
    ]

    return (
        <Box sx={{
            bgcolor: "background.paper",
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            alignItems: 'center'
        }}>
            <Avatar sx={{
                color: 'text.secondary',
                bgcolor: '#4A4943'
            }}>AM</Avatar>
            <Box component='ul'
                sx={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                }}>
                {LiItems.map((i) => {
                    const isSelected = selectedList === i.id;
                    return (
                        <Box component='li'>
                            <IconButton onClick={() => setSelectedList(i.id)}
                                sx={{
                                    bgcolor: isSelected ? '#4A4943' : 'transparent',
                                    borderRadius: '16px',
                                    padding: '12px',
                                    my: '10px',
                                    '&:hover': {
                                        bgcolor: isSelected ? '#5A5953' : 'rgba(255, 255, 255, 0.08)',
                                    }
                                }}
                            >
                                {<i.icon sx={{
                                    color: isSelected ? 'text.primary' : 'text.secondary',
                                    fontSize: '32px'
                                }} />}
                            </IconButton>
                        </Box>
                    )
                })}
            </Box>
        </Box>
    )
}
export default SideBar