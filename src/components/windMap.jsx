import { Avatar, Box, Typography } from "@mui/material"
import { ClassesBasedStyle } from "../themeProvider/withStyles"
import LocationOnIcon from '@mui/icons-material/LocationOn';

const WindMap = () => {
    const { classes } = ClassesBasedStyle()

    return (
        <Box
            className={classes.WindMap}
            sx={{
                bgcolor: 'background.paper'
            }}
        >
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                zIndex: 1
            }}>
                <Typography sx={{
                    fontSize: '20px',
                    fontWeight: 400,
                    color: 'text.primary',
                    letterSpacing: '-0.5px'
                }}>
                    Wind Map
                </Typography>

                <Typography sx={{
                    fontSize: '36px',
                    fontWeight: 500,
                    mt: '16px',
                    lineHeight: 1,
                    display: 'flex',
                    alignItems: 'baseline',
                    color: 'text.primary',
                }}>
                    12
                    <Typography component="span" sx={{ fontSize: '20px', ml: '4px', fontWeight: 400, color: 'text.primary' }}>
                        km/h
                    </Typography>
                </Typography>

                <Typography sx={{
                    fontSize: '16px',
                    color: 'rgba(255, 255, 255, 0.6)',
                    mt: '6px'
                }}>
                    Northwest
                </Typography>
            </Box>
            <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                mr: '20px',
            }}>
                <Avatar sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(4px)',
                    width: '76px',
                    height: '76px',
                }}>
                    <LocationOnIcon sx={{
                        color: 'text.primary',
                        fontSize: '36px'
                    }} />
                </Avatar>
            </Box>
        </Box >
    )
}

export default WindMap