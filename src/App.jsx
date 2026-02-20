import { useState } from 'react';
import {
  Container,
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Collapse,
  Paper,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Link,
} from '@mui/material';
import {
  NavigateBefore,
  NavigateNext,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';
import { artists } from './data';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1DB954',
    },
    background: {
      default: '#121212',
      paper: '#181818',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B3B3B3',
    },
  },
  typography: {
    fontFamily: '"Circular Std", "Helvetica Neue", Arial, sans-serif',
    h3: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '500px',
          textTransform: 'none',
          fontWeight: 700,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          transition: 'all 0.3s ease',
        },
      },
    },
  },
});

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % artists.length);
    setExpanded(false);
  };

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? artists.length - 1 : prevIndex - 1
    );
    setExpanded(false);
  };

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const currentArtist = artists[currentIndex];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          position: 'relative',
          py: 3,
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${currentArtist.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(50px)',
            transform: 'scale(1.1)',
            zIndex: -2,
            transition: 'background-image 0.5s ease-in-out',
          },
          '&::after': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(180deg, rgba(29, 185, 84, 0.4) 0%, rgba(18, 18, 18, 0.6) 50%, rgba(18, 18, 18, 0.7) 100%)',
            zIndex: -1,
          },
        }}
      >
        <Container maxWidth="sm">
          <Box sx={{ textAlign: 'center', mb: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                color: 'white',
                mb: 2,
                textShadow: '0 4px 12px rgba(0,0,0,0.5)',
                fontWeight: 800,
              }}
            >
              My Top 10 R&B Artists
            </Typography>

            <Paper
              elevation={3}
              sx={{
                p: 2.5,
                backgroundColor: 'rgba(24, 24, 24, 0.85)',
                backdropFilter: 'blur(10px)',
                borderRadius: 2,
                maxWidth: 450,
                width: '100%',
              }}
            >
              <Typography variant="h6" sx={{ color: '#1DB954', mb: 0.5, fontWeight: 700 }}>
                Theeanna Jether Alejos
              </Typography>
              <Typography variant="body1" sx={{ color: '#B3B3B3', mb: 0.5 }}>
                CPEITEL3
              </Typography>
              <Typography variant="body1" sx={{ color: '#B3B3B3' }}>
                IT3A
              </Typography>
            </Paper>
          </Box>

          <Card
            elevation={8}
            sx={{
              backgroundColor: 'rgba(24, 24, 24, 0.85)',
              backdropFilter: 'blur(20px)',
              maxWidth: 450,
              mx: 'auto',
              mb: 3,
            }}
          >
            <Box sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                height="300"
                image={currentArtist.imageUrl}
                alt={currentArtist.alt}
                sx={{
                  objectFit: 'cover',
                }}
              />
              
              <IconButton
                onClick={handlePrevious}
                sx={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'rgba(29, 185, 84, 0.9)',
                  color: 'white',
                  width: 48,
                  height: 48,
                  '&:hover': {
                    backgroundColor: '#1ed760',
                    transform: 'translateY(-50%) scale(1.1)',
                  },
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                }}
              >
                <NavigateBefore fontSize="large" />
              </IconButton>

              <IconButton
                onClick={handleNext}
                sx={{
                  position: 'absolute',
                  right: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'rgba(29, 185, 84, 0.9)',
                  color: 'white',
                  width: 48,
                  height: 48,
                  '&:hover': {
                    backgroundColor: '#1ed760',
                    transform: 'translateY(-50%) scale(1.1)',
                  },
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                }}
              >
                <NavigateNext fontSize="large" />
              </IconButton>
            </Box>

            <CardContent 
              sx={{ 
                p: 2.5,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  mb: 1.5,
                }}
              >
                <Link
                  href={currentArtist.spotifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="hover"
                  sx={{
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: 'white', 
                      fontWeight: 600, 
                      textAlign: 'center',
                      '&:hover': {
                        color: '#1DB954',
                      },
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {currentArtist.fullName}
                  </Typography>
                </Link>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: expanded ? 1.5 : 0,
                }}
              >
                <Button
                  onClick={handleExpandClick}
                  endIcon={expanded ? <ExpandLess /> : <ExpandMore />}
                  size="small"
                  sx={{
                    color: '#1DB954',
                    fontSize: '0.85rem',
                    '&:hover': {
                      backgroundColor: 'rgba(29, 185, 84, 0.1)',
                    },
                  }}
                >
                  {expanded ? 'Read Less' : 'Read More'}
                </Button>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#B3B3B3',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                  }}
                >
                  {currentIndex + 1} of {artists.length}
                </Typography>
              </Box>

              <Collapse in={expanded} timeout="auto" unmountOnExit>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#B3B3B3',
                    lineHeight: 1.6,
                    fontSize: '0.875rem',
                    mt: 1,
                  }}
                >
                  {currentArtist.description}
                </Typography>
              </Collapse>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;