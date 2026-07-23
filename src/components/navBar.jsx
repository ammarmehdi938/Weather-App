import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Box, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const NavBar = () => {
    return (
        <Box sx={{
            // Applied background gradient matching the image
            background: 'linear-gradient(180deg, #181818 0%, #202020 100%)',
            borderBottom: '1px solid #282828', // Adds a subtle bottom border
            color: '#FBFAF9',
            display: 'flex',
            alignItems: 'center',
            p: '16px 24px', // Standardized padding for navbar elements
            justifyContent: 'space-between',
            width: '100%',
            boxSizing: 'border-box',
        }}>
            {/* Left side: Location and Date */}
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5, // Space between the icon and text column
            }}>
                <LocationOnIcon sx={{ color: '#FDFDFD' }} />

                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    // This tiny margin-left perfectly aligns the secondary text below the main text
                    ml: 0.5,
                }}>
                    <Typography sx={{
                        fontSize: '18px',
                        fontWeight: '500', // Bolded to match the reference
                        color: '#FDFDFD'
                    }}>
                        {/* Fixed typo in original request */}
                        Brooklyn, New York, USA
                    </Typography>
                    <Typography sx={{
                        color: '#72706E',
                        fontSize: '15px' // Slightly smaller to match secondary text
                    }}>
                        Friday, January 4
                    </Typography>
                </Box>
            </Box>

            {/* Right side: Search and Download Container */}
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2 // Space between the search button and the download button
            }}>
                {/* Search Button Container */}
                <Box sx={{
                    bgcolor: '#303030', // New dark background color
                    height: '40px', // Uniform height
                    width: '40px', // Uniform width
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center', // Centers the single icon perfectly
                    cursor: 'pointer',
                    border: '1px solid #383838', // Subtly lighter border
                }}>
                    <SearchIcon sx={{ color: '#E8E8E8' }} />
                </Box>

                {/* Download App Button Container */}
                <Box sx={{
                    bgcolor: '#303030',
                    height: '40px',
                    borderRadius: '20px', // Pill shape
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: '0 20px', // Proper padding inside the pill
                    cursor: 'pointer',
                    border: '1px solid #383838',
                }}>
                    <Typography sx={{
                        fontSize: '15px',
                        color: '#E8E8E8'
                    }}>
                        Download App
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default NavBar;