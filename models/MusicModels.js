// Models voor TuneVault muziek app

export class Track {
  constructor(id, title, artist, album, duration, genre, imageUrl, isLiked = false) {
    this.id = id;
    this.title = title;
    this.artist = artist;
    this.album = album;
    this.duration = duration; // in seconds
    this.genre = genre;
    this.imageUrl = imageUrl;
    this.isLiked = isLiked;
  }

  // Methode om duration in min:sec format te krijgen
  getFormattedDuration() {
    const minutes = Math.floor(this.duration / 60);
    const seconds = this.duration % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  // Methode om track info te krijgen
  getTrackInfo() {
    return `${this.title} - ${this.artist}`;
  }

  // Toggle like status
  toggleLike() {
    this.isLiked = !this.isLiked;
    return this.isLiked;
  }
}

export class Playlist {
  constructor(id, name, description, tracks = [], creator = 'You', isPublic = false) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.tracks = tracks; // Array van Track objecten
    this.creator = creator;
    this.isPublic = isPublic;
    this.createdAt = new Date();
  }

  // Voeg track toe aan playlist
  addTrack(track) {
    if (!this.tracks.find(t => t.id === track.id)) {
      this.tracks.push(track);
      return true;
    }
    return false; // Track already exists
  }

  // Verwijder track uit playlist
  removeTrack(trackId) {
    this.tracks = this.tracks.filter(track => track.id !== trackId);
  }

  // Krijg totale duur van playlist
  getTotalDuration() {
    const totalSeconds = this.tracks.reduce((total, track) => total + track.duration, 0);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}u ${minutes}min`;
    }
    return `${minutes}min`;
  }

  // Krijg aantal tracks
  getTrackCount() {
    return this.tracks.length;
  }

  // Krijg playlist info
  getPlaylistInfo() {
    return `${this.getTrackCount()} tracks • ${this.getTotalDuration()}`;
  }
}

export class User {
  constructor(id, username, displayName, email, avatar = null) {
    this.id = id;
    this.username = username;
    this.displayName = displayName;
    this.email = email;
    this.avatar = avatar;
    this.playlists = [];
    this.likedTracks = [];
    this.followedArtists = [];
    this.stats = {
      totalListeningHours: 0,
      tracksPlayed: 0,
      playlistsCreated: 0
    };
  }

  // Voeg playlist toe
  addPlaylist(playlist) {
    this.playlists.push(playlist);
    this.stats.playlistsCreated++;
  }

  // Like een track
  likeTrack(track) {
    if (!this.likedTracks.find(t => t.id === track.id)) {
      track.toggleLike();
      this.likedTracks.push(track);
      return true;
    }
    return false;
  }

  // Unlike een track
  unlikeTrack(trackId) {
    const track = this.likedTracks.find(t => t.id === trackId);
    if (track) {
      track.toggleLike();
      this.likedTracks = this.likedTracks.filter(t => t.id !== trackId);
      return true;
    }
    return false;
  }

  // Krijg gebruiker statistieken
  getStats() {
    return {
      playlists: this.playlists.length,
      likedTracks: this.likedTracks.length,
      weeklyHours: Math.floor(Math.random() * 50) + 10 // Mock weekly hours
    };
  }
}