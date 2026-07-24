import { Box } from "@mui/material"
import { ClassesBasedStyle } from "../themeProvider/withStyles"

const DailyBasedWeather = () => {
    const { classes } = ClassesBasedStyle()

    return (
        <Box component='ul' className={classes.dailyBasedUl} sx={{
            bgcolor: 'background.paper'
        }}>
            123
        </Box>
    )
}
export default DailyBasedWeather