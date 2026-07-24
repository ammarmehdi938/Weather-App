import { Box, Typography } from "@mui/material";
import { ClassesBasedStyle } from "../themeProvider/withStyles";

const CurrentWeather = () => {
    const { classes } = ClassesBasedStyle();

    return (
        <Box className={classes.weatherCard}>
            {/* Left Column: Temperature and Weather Info */}
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%'
            }}>
                <Box>
                    <Typography variant="h1" sx={{
                        color: 'text.primary',
                        fontSize: '5.5rem',
                        fontWeight: 300,
                        lineHeight: 1,
                        mb: 1
                    }}>
                        18°
                    </Typography>
                    <Typography sx={{
                        color: 'text.primary',
                        fontSize: '2rem',
                        fontWeight: 500,
                        lineHeight: 1.2
                    }}>
                        Stormy
                    </Typography>
                    <Typography sx={{
                        color: 'text.primary',
                        fontSize: '1.2rem',
                        fontWeight: 400,
                        mt: 0.5
                    }}>
                        with partly cloudy
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto' }}>
                    <Box className={classes.weatherBadge}>
                        <Typography variant="caption" sx={{ color: 'text.primary', mr: 1 }}>H</Typography>
                        <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 'bold' }}>29°</Typography>
                    </Box>
                    <Box className={classes.weatherBadge}>
                        <Typography variant="caption" sx={{ color: 'text.primary', mr: 1 }}>L</Typography>
                        <Typography variant="caption" sx={{ color: 'text.primary' }}>12°</Typography>
                    </Box>
                </Box>
            </Box>

            <Box className={classes.descCard}>
                <Typography sx={{
                    color: 'text.primary',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    fontWeight: 400
                }}>
                    With real time data and advanced technology, we provide reliable forecasts for any location around the world.
                </Typography>
            </Box>
        </Box>
    );
};

export default CurrentWeather;