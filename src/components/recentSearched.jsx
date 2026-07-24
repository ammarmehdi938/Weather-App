import { Box, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { ClassesBasedStyle } from "../themeProvider/withStyles";
import { Cloud } from "@mui/icons-material";
import { CloudySnowing } from "@mui/icons-material";

const mockWeatherData = [
    {
        id: 1,
        city: "Liverpool, UK",
        condition: "Partly Cloudy",
        temp: "16°",
        icon: "🌦️",
    },
    {
        id: 2,
        city: "Palermo, Italy",
        condition: "Rain/Thunder",
        temp: "-2°",
        icon: "⛈️",
    },
];

const RecentSearched = () => {
    const { classes } = ClassesBasedStyle();

    return (
        <Box className={classes.RecentSearched}
            sx={{
                bgcolor: 'background.paper'
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        color: "text.primary",
                        fontWeight: 500,
                        fontSize: "1.15rem",
                        letterSpacing: "-0.3px",
                    }}
                >
                    Recently Searched
                </Typography>
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        color: "text.secondary",
                    }}
                >
                    <Typography sx={{ fontSize: "0.9rem", fontWeight: 400 }}>
                        See All
                    </Typography>
                    <ChevronRightIcon sx={{ fontSize: "1.1rem", marginLeft: "2px" }} />
                </Box>
            </Box>
            <Box
                component="ul"
                sx={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                }}
            >
                {mockWeatherData.map((item) => (
                    <Box
                        key={item.id}
                        component="li"
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            bgcolor: "background.default",
                            borderRadius: "20px",
                            padding: "16px 20px",
                            transition: "background-color 0.2s",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
                            <Box
                                sx={{
                                    fontSize: "2.2rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                {item.icon}
                            </Box>
                            <Box>
                                <Typography
                                    sx={{
                                        color: "#ffffff",
                                        fontSize: "1.05rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {item.city}
                                </Typography>
                                <Typography
                                    sx={{
                                        color: "#888888",
                                        fontSize: "0.88rem",
                                        fontWeight: 400,
                                        marginTop: "2px",
                                    }}
                                >
                                    {item.condition}
                                </Typography>
                            </Box>
                        </Box>
                        <Typography
                            sx={{
                                color: "#ffffff",
                                fontSize: "2.3rem",
                                fontWeight: 300,
                                letterSpacing: "-1px",
                            }}
                        >
                            {item.temp}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default RecentSearched;