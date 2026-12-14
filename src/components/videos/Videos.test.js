import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import VideosPage from './VideosPage';
import VideoPage from './VideoPage';
import videos from './videos.json';

const sample = [
  {
    slug: 'older-talk',
    title: 'Older talk',
    date: '2026-01-05',
    duration: '31:10',
    src: 'https://videos.jonyen.com/older-talk.mp4',
    description: 'The first one.',
  },
  {
    slug: 'newer-talk',
    title: 'Newer talk',
    date: '2026-11-20',
    src: 'https://videos.jonyen.com/newer-talk.mp4',
    poster: 'https://videos.jonyen.com/newer-talk.jpg',
  },
  {
    slug: 'private-cut',
    title: 'Private cut',
    date: '2026-12-01',
    src: 'https://videos.jonyen.com/private-cut.mp4',
    unlisted: true,
  },
];

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/videos" element={<VideosPage videos={sample} />} />
        <Route path="/videos/:slug" element={<VideoPage videos={sample} />} />
      </Routes>
    </MemoryRouter>
  );
}

test('lists listed videos newest first and leaves out unlisted ones', () => {
  renderAt('/videos');
  const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
  expect(titles).toEqual(['Newer talk', 'Older talk']);
  expect(screen.queryByText('Private cut')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Older talk/ })).toHaveAttribute('href', '/videos/older-talk');
});

test('shows an empty state when there are no videos', () => {
  render(
    <MemoryRouter>
      <VideosPage videos={[]} />
    </MemoryRouter>
  );
  expect(screen.getByText('No videos yet.')).toBeInTheDocument();
});

test('plays the video for its slug, including unlisted ones', () => {
  renderAt('/videos/private-cut');
  expect(screen.getByRole('heading', { level: 1, name: 'Private cut' })).toBeInTheDocument();
  const player = screen.getByLabelText('Private cut', { selector: 'video' });
  expect(player).toHaveAttribute('src', 'https://videos.jonyen.com/private-cut.mp4');
  expect(player).toHaveAttribute('preload', 'metadata');
});

test('shows the date as a calendar day and the duration', () => {
  renderAt('/videos/older-talk');
  expect(screen.getByText('January 5, 2026 · 31:10')).toBeInTheDocument();
});

test('says so when the slug is unknown', () => {
  renderAt('/videos/nope');
  expect(screen.getByRole('heading', { name: 'Video not found' })).toBeInTheDocument();
});

test('every entry in videos.json is complete and has a unique, URL-safe slug', () => {
  const slugs = videos.map((v) => v.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const v of videos) {
    expect(v.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(v.title).toBeTruthy();
    expect(v.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(v.src).toMatch(/^https:\/\//);
  }
});
