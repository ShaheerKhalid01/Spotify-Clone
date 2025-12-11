import { Howl } from 'howler';

class AudioPlayer {
  constructor() {
    this.sound = null;
    this.currentTrack = null;
    this.onPlay = null;
    this.onPause = null;
    this.onEnd = null;
    this.onLoad = null;
    this.onStop = null;
    this.onSeek = null;
  }

  load(track, { autoplay = false, onPlay, onPause, onEnd, onLoad, onStop, onSeek } = {}) {
    // Clean up previous sound if it exists
    if (this.sound) {
      this.sound.unload();
    }

    // Set up event handlers
    this.onPlay = onPlay;
    this.onPause = onPause;
    this.onEnd = onEnd;
    this.onLoad = onLoad;
    this.onStop = onStop;
    this.onSeek = onSeek;

    this.currentTrack = track;
    
    this.sound = new Howl({
      src: [track.audio],
      html5: true,
      autoplay,
      onplay: () => this.onPlay?.(this.currentTrack),
      onpause: () => this.onPause?.(this.currentTrack),
      onend: () => this.onEnd?.(this.currentTrack),
      onload: () => this.onLoad?.(this.currentTrack),
      onstop: () => this.onStop?.(this.currentTrack),
      onseek: () => this.onSeek?.(this.sound.seek())
    });

    return this;
  }

  play() {
    if (this.sound) {
      this.sound.play();
    }
    return this;
  }

  pause() {
    if (this.sound) {
      this.sound.pause();
    }
    return this;
  }

  stop() {
    if (this.sound) {
      this.sound.stop();
    }
    return this;
  }

  seek(seconds) {
    if (this.sound) {
      this.sound.seek(seconds);
    }
    return this;
  }

  setVolume(volume) {
    if (this.sound) {
      this.sound.volume(volume);
    }
    return this;
  }

  getDuration() {
    return this.sound ? this.sound.duration() : 0;
  }

  getCurrentTime() {
    return this.sound ? this.sound.seek() : 0;
  }

  isPlaying() {
    return this.sound ? this.sound.playing() : false;
  }

  unload() {
    if (this.sound) {
      this.sound.unload();
      this.sound = null;
    }
    this.currentTrack = null;
  }
}

export const audioPlayer = new AudioPlayer();
