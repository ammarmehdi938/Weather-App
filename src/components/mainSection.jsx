import { Box } from "@mui/material"
import CurrentWeather from "./currentWeather"
import HourBasedWeather from "./hourBasedWeather"
import DailyBasedWeather from "./dailyBasedWeather"
import LiveConditionChart from "./liveConditionChart"
import RecentSearched from "./recentSearched"
import WindMap from "./windMap"

const MainContent = () => {
    return (
        <Box sx={{
            display: 'flex',
            gap: 2
        }}>
            <Box sx={{
                width: '60%',
                display: 'flex',
                flexDirection: 'column',
                gap: 2
            }}>
                <CurrentWeather />
                <HourBasedWeather />
                <DailyBasedWeather />
            </Box>
            <Box sx={{
                width: '40%',
                display: 'flex',
                flexDirection: 'column',
                gap: 2
            }}>
                <LiveConditionChart />
                <RecentSearched />
                <WindMap />
            </Box>
        </Box>
    )
}
export default MainContent