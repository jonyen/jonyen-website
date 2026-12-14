import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import VideosLayout from './VideosLayout';
import allVideos from './videos.json';
import { formatVideoDate } from './format';

// Lists every video not marked "unlisted", newest first. Unlisted videos still
// have their own page at /videos/<slug>; they just are not shown here.
export default function VideosPage({ videos = allVideos, ...props }) {
  const listed = videos
    .filter((video) => !video.unlisted)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <VideosLayout {...props}>
      <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
        <Typography
          sx={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--color-gold)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            mb: 2,
          }}
        >
          Videos
        </Typography>
        <Typography
          component="h1"
          sx={{
            fontFamily: 'var(--font-display)',
            fontSize: { xs: '2.5rem', md: '3.5rem' },
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--color-ink)',
          }}
        >
          Watch
        </Typography>
      </Box>

      {listed.length === 0 ? (
        <Typography sx={{ textAlign: 'center', fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}>
          No videos yet.
        </Typography>
      ) : (
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 3 }}>
          {listed.map((video) => (
            <Box component="li" key={video.slug}>
              <Box
                component={Link}
                to={`/videos/${video.slug}`}
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 3,
                  p: 2,
                  textDecoration: 'none',
                  backgroundColor: 'var(--color-paper)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '16px',
                  transition: 'border-color 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    borderColor: 'var(--color-gold)',
                    boxShadow: '0 20px 40px -20px rgba(0, 0, 0, 0.15)',
                  },
                }}
              >
                {video.poster && (
                  <Box
                    component="img"
                    src={video.poster}
                    alt=""
                    loading="lazy"
                    sx={{
                      width: { xs: '100%', sm: 240 },
                      aspectRatio: '16 / 9',
                      objectFit: 'cover',
                      borderRadius: '10px',
                      flexShrink: 0,
                      backgroundColor: 'var(--color-cream)',
                    }}
                  />
                )}
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      color: 'var(--color-ink)',
                      lineHeight: 1.2,
                      mb: 1,
                    }}
                  >
                    {video.title}
                  </Typography>
                  <Typography
                    sx={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-secondary)', mb: 1 }}
                  >
                    {formatVideoDate(video.date)}
                    {video.duration ? ` · ${video.duration}` : ''}
                  </Typography>
                  {video.description && (
                    <Typography sx={{ fontFamily: 'var(--font-body)', color: 'var(--color-ink)', lineHeight: 1.6 }}>
                      {video.description}
                    </Typography>
                  )}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </VideosLayout>
  );
}
