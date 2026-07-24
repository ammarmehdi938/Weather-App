import { makeStyles } from "tss-react/mui";
import cloudBG from "../assets/clouds.avif";

export const ClassesBasedStyle = makeStyles()((theme) => {
    const isDark = theme.palette.mode === 'dark';

    return {
        weatherCard: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '340px',
            width: '100%',
            maxWidth: '800px',
            borderRadius: '24px',
            padding: '32px',
            boxSizing: 'border-box',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundImage: isDark
                ? `linear-gradient(to right, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0.2) 100%), url(${cloudBG})`
                : `linear-gradient(to right,  rgba(255,255,255,0.3) 100%), url(${cloudBG})`,
        },
        descCard: {
            width: '240px',
            height: '75%',
            display: 'flex',
            alignItems: 'center',
            padding: '20px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxSizing: 'border-box',
        },
        weatherBadge: {
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            padding: '6px 16px',
            borderRadius: '20px',
            backdropFilter: 'blur(5px)',
        },

        hourUl: {
            listStyle: 'none',
            display: 'flex',
            height: '150px',
            maxWidth: '800px',
            width: '100%',
            borderRadius: '24px',
        },
        dailyBasedUl: {
            listStyle: 'none',
            display: 'flex',
            height: '150px',
            maxWidth: '800px',
            width: '100%',
            borderRadius: '24px',
        },
        LiveConditionChart: {
            listStyle: 'none',
            display: 'flex',
            height: '230px',
            maxWidth: '800px',
            width: '100%',
            borderRadius: '24px',
        },
        RecentSearched: {
            width: "100%",
            maxWidth: 480,
            bgcolor: "background.paper",
            borderRadius: "24px",
            padding: "24px",
            boxSizing: "border-box",
        },
        WindMap: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '24px',
            borderRadius: '24px',
            backgroundPosition: 'center',
            width: '100%',
            boxSizing: 'border-box',

        }




    };
});