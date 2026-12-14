import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link, useParams } from 'react-router-dom';
import VideosLayout from './VideosLayout';
import allVideos from './videos.json';
import { formatVideoDate } from './format';

// One video, played straight from R2 with the browser's own player. The MP4
// must be encoded with "faststart" (see docs/videos.md) so playback starts
// before the whole file has downloaded.
export default function VideoPage({ videos = allVideos, ...props }) {
  const { slug } = useParams();
  const video = videos.find((v) => v.slug === slug);

  React.useEffect(() => {
    const previous = document.title;
    document.title = video ? `${video.title} | Jon Yen` : 'Video not found | Jon Yen';
    return () => {
      document.title = previous;
    };
  }, [video]);

  if (!video) {
    return (
      <VideosLayout backTo="/videos" backLabel="Back to videos" {...props}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            component="h1"
            sx={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 600, color: 'var(--color-ink)', mb: 2 }}
          >
            Video not found
          </Typography>
          <Typography sx={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-secondary)' }}>
            It may have been moved or taken down. <Link to="/videos">See all videos</Link>.
          </Typography>
        </Box>
      </VideosLayout>
    );
  }

  return (
    <VideosLayout backTo="/videos" backLabel="Back to videos" {...props}>
      <Box
        component="video"
        aria-label={video.title}
        controls
        playsInline
        preload="metadata"
        poster={video.poster}
        src={video.src}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: '16 / 9',
          backgroundColor: '#000',
          borderRadius: '16px',
          mb: 4,
        }}
      >
        Your browser can't play this video. <a href={video.src}>Download it instead</a>.
      </Box>
      <Typography
        component="h1"
        sx={{
          fontFamily: 'var(--font-display)',
          fontSize: { xs: '2rem', md: '2.75rem' },
          fontWeight: 600,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          color: 'var(--color-ink)',
          mb: 1,
        }}
      >
        {video.title}
      </Typography>
      <Typography sx={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-secondary)', mb: 3 }}>
        {formatVideoDate(video.date)}
        {video.duration ? ` · ${video.duration}` : ''}
      </Typography>
      {video.description && (
        <Typography sx={{ fontFamily: 'var(--font-body)', fontSize: '1.0625rem', color: 'var(--color-ink)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
          {video.description}
        </Typography>
      )}
    </VideosLayout>
  );
}
