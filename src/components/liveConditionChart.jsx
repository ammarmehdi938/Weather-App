import { Box, Typography } from "@mui/material"
import { ClassesBasedStyle } from "../themeProvider/withStyles"
import { LineChart } from "recharts"

const LiveConditionChart = () => {
    const { classes } = ClassesBasedStyle()

    return (
        <Box component='ul' className={classes.LiveConditionChart} sx={{
            bgcolor: 'background.paper'
        }}>
            <Typography>
                Live Conditions
            </Typography>

        </Box>
    )
}
export default LiveConditionChart