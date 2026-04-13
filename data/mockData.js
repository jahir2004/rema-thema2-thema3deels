// Mock data voor TuneVault app
import { Playlist, Track, User } from '../models/MusicModels.js';

// Mock tracks data
export const mockTracks = [
  new Track(
    '1',
    'Bohemian Rhapsody',
    'Queen',
    'A Night at the Opera',
    355,
    'Rock',
    null,
    true
  ),
  new Track(
    '2',
    'Hotel California',
    'Eagles',
    'Hotel California',
    391,
    'Rock',
    null,
    false
  ),
  new Track(
    '3',
    'Stairway to Heaven',
    'Led Zeppelin',
    'Led Zeppelin IV',
    482,
    'Rock',
    null,
    true
  ),
  new Track(
    '4',
    'As It Was',
    'Harry Styles',
    'Harry\'s House',
    167,
    'Pop',
    null,
    true
  ),
  new Track(
    '5',
    'Anti-Hero',
    'Taylor Swift',
    'Midnights',
    200,
    'Pop',
    null,
    false
  ),
  new Track(
    '6',
    'Unholy',
    'Sam Smith ft. Kim Petras',
    'Gloria',
    156,
    'Pop',
    null,
    false
  ),
  new Track(
    '7',
    'Take Five',
    'Dave Brubeck',
    'Time Out',
    324,
    'Jazz',
    null,
    false
  ),
  new Track(
    '8',
    'What a Wonderful World',
    'Louis Armstrong',
    'What a Wonderful World',
    137,
    'Jazz',
    null,
    true
  ),
  new Track(
    '9',
    'Blinding Lights',
    'The Weeknd',
    'After Hours',
    200,
    'Pop',
    null,
    true
  ),
  new Track(
    '10',
    'Bad Guy',
    'Billie Eilish',
    'When We All Fall Asleep',
    194,
    'Pop',
    null,
    false
  )
];

// Mock playlists data
export const mockPlaylists = [
  new Playlist(
    'playlist1',
    'Mijn Roadtrip Mix',
    'Perfecte muziek voor lange autoritten',
    [mockTracks[0], mockTracks[1], mockTracks[2], mockTracks[8]],
    'You'
  ),
  new Playlist(
    'playlist2',
    'Workout Beats',
    'High energy muziek voor je workout',
    [mockTracks[3], mockTracks[8], mockTracks[9]],
    'You'
  ),
  new Playlist(
    'playlist3',
    'Chill Vibes',
    'Relaxte muziek voor rustige momenten',
    [mockTracks[6], mockTracks[7], mockTracks[4]],
    'You'
  ),
  new Playlist(
    'playlist4',
    'Top Hits 2024',
    'De beste nummers van dit jaar',
    [mockTracks[3], mockTracks[4], mockTracks[5], mockTracks[9]],
    'TuneVault'
  ),
];

// Mock user data
export const mockUser = new User(
  'user1',
  'muziekfan2024',
  'MuziekFan2024 🎵',
  'muziek@example.com',
  null
);

// Initialiseer user data
mockUser.addPlaylist(mockPlaylists[0]);
mockUser.addPlaylist(mockPlaylists[1]);
mockUser.addPlaylist(mockPlaylists[2]);

// Voeg liked tracks toe
mockUser.likeTrack(mockTracks[0]);
mockUser.likeTrack(mockTracks[2]);
mockUser.likeTrack(mockTracks[3]);
mockUser.likeTrack(mockTracks[7]);
mockUser.likeTrack(mockTracks[8]);

// Trending data
export const trendingTracks = [
  { ...mockTracks[3], plays: '2.1M', rank: 1 },
  { ...mockTracks[4], plays: '1.8M', rank: 2 },
  { ...mockTracks[5], plays: '1.5M', rank: 3 },
];

// Genres data
export const musicGenres = [
  { id: '1', name: 'Rock', icon: 'musical-notes', color: '#FF6B6B', tracks: mockTracks.filter(t => t.genre === 'Rock') },
  { id: '2', name: 'Pop', icon: 'heart', color: '#4ECDC4', tracks: mockTracks.filter(t => t.genre === 'Pop') },
  { id: '3', name: 'Jazz', icon: 'wine', color: '#F8B500', tracks: mockTracks.filter(t => t.genre === 'Jazz') },
  { id: '4', name: 'Hip Hop', icon: 'headset', color: '#95E1D3', tracks: [] },
];

// Recent activity data
export const recentActivity = [
  { track: mockTracks[0], timestamp: '5 min geleden' },
  { track: mockTracks[1], timestamp: '12 min geleden' },
  { track: mockTracks[2], timestamp: '25 min geleden' },
];

// Recommended playlists
export const recommendedPlaylists = [
  {
    id: 'discover1',
    title: 'Discover Weekly',
    description: 'Nieuwe muziek gebaseerd op jouw smaak',
    icon: 'sparkles',
    color: '#FFD700'
  },
  {
    id: 'radio1',
    title: 'Chill Radio',
    description: 'Relaxte mix van verschillende artiesten',
    icon: 'radio',
    color: '#00D4AA'
  }
];

// Quick actions data
export const quickActions = [
  {
    id: 'favorites',
    title: 'Favorieten',
    icon: 'heart',
    color: '#FF6B6B',
    count: mockUser.likedTracks.length
  },
  {
    id: 'shuffle',
    title: 'Shuffle',
    icon: 'shuffle',
    color: '#4ECDC4'
  },
  {
    id: 'downloads',
    title: 'Downloads',
    icon: 'download',
    color: '#95E1D3',
    count: '12'
  }
];

// Currently playing track (mock)
export const currentlyPlaying = {
  track: mockTracks[0],
  isPlaying: true,
  progress: 0.3, // 30% of the track
  volume: 0.8
};

// User achievements
export const userAchievements = [
  {
    id: 'explorer',
    title: 'Music Explorer',
    description: '100+ nieuwe artiesten ontdekt',
    icon: 'trophy',
    color: '#FFD700',
    unlocked: true
  },
  {
    id: 'playlist_master',
    title: 'Playlist Master',
    description: '50+ playlists aangemaakt',
    icon: 'star',
    color: '#FFD700',
    unlocked: true
  },
  {
    id: 'audiophile',
    title: 'Audiofiel',
    description: '1000+ uur geluisterd',
    icon: 'headset',
    color: '#FFD700',
    unlocked: true
  }
];