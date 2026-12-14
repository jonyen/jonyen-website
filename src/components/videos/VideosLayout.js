import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from 'react-router-dom';
import AppTheme from '../shared-theme/AppTheme';
import ColorModeIconDropdown from '../shared-theme/ColorModeIconDropdown';

// Page frame shared by /videos and /videos/:slug: the same fixed bar with a
// back button and color-mode toggle as the portfolio and travel pages.
export default function VideosLayout({ backTo = '/', backLabel = 'Back to home', children, ...props }) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <Box className="noise-overlay">
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1100,
            py: 2,
            px: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(var(--color-paper-rgb, 250, 248, 245), 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--color-border)',
            '[data-mui-color-scheme="dark"] &': {
              backgroundColor: 'rgba(10, 22, 40, 0.85)',
            },
          }}
        >
          <IconButton
            component={Link}
            to={backTo}
            sx={{
              color: 'var(--color-ink)',
              '&:hover': {
                backgroundColor: 'var(--color-gold-dim)',
                color: 'var(--color-gold)',
              },
            }}
            aria-label={backLabel}
          >
            <ArrowBackIcon />
          </IconButton>
          <ColorModeIconDropdown />
        </Box>

        <Box component="main" sx={{ pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 12 }, minHeight: '100vh' }}>
          <Container maxWidth="md">{children}</Container>
        </Box>
      </Box>
    </AppTheme>
  );
}
