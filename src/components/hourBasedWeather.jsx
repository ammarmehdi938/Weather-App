import { Box, Typography } from "@mui/material"
import CloudIcon from '@mui/icons-material/Cloud';
import CloudySnowingIcon from '@mui/icons-material/CloudySnowing';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import { ClassesBasedStyle } from "../themeProvider/withStyles";

const HourBasedWeather = () => {

    const { classes } = ClassesBasedStyle()
    const WeatherData = [
        { time: 'Now', icon: 'CloudIcon', temperature: '18°' },
        { time: '2PM', icon: 'CloudIcon', temperature: '19°' }
    ]
    return (
        <Box>

            <Box component='ul'
                className={classes.hourUl}
                sx={{
                    bgcolor: 'background.paper',
                }}>
                {
                    WeatherData.map((item, index) => {
                        return (
                            <Box component="li" key="index" className={classes.hourUl}>
                                <Typography>
                                    {item.time}
                                </Typography>
                                <Typography>
                                    {item.icon}
                                </Typography>
                                <Typography>
                                    {item.temperature}
                                </Typography>

                            </Box>
                        )
                    })
                }

            </Box >
        </Box>
    )
}
export default HourBasedWeather