import { Injectable, signal } from '@angular/core';
import { Song } from '../models/song.model';

@Injectable({
  providedIn: 'root',
})
export class MusicService {
  private _songs = signal<Song[]>([]);
  private nextId = 4;

  constructor() {
    this._songs.set([
      {
        id: 1,
        title: 'Bohemian Rhapsody',
        grupo: 'Queen',
        integrantes: ['Freddie Mercury', 'Brian May', 'John Deacon', 'Roger Taylor'],
        imagenalbum: 'https://picsum.photos/id/101/200/200',
        archivoMp3: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        isFavorite: false
      },
      {
        id: 2,
        title: 'Stairway to Heaven',
        grupo: 'Led Zeppelin',
        integrantes: ['Robert Plant', 'Jimmy Page', 'John Paul Jones', 'John Bonham'],
        imagenalbum: 'https://picsum.photos/id/102/200/200',
        archivoMp3: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        isFavorite: true
      },
      {
        id: 3,
        title: 'Smells Like Teen Spirit',
        grupo: 'Nirvana',
        integrantes: ['Kurt Cobain', 'Krist Novoselic', 'Dave Grohl'],
        imagenalbum: 'https://picsum.photos/id/103/200/200',
        archivoMp3: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        isFavorite: false
      }
    ]);
  }

  get songs() {
    return this._songs.asReadonly();
  }

  addSong(song: Omit<Song, 'id' | 'isFavorite'>) {
    const newSong: Song = { ...song, id: this.nextId++, isFavorite: false };
    this._songs.update(songs => [...songs, newSong]);
  }

  updateSong(updatedSong: Song) {
    this._songs.update(songs => 
      songs.map(song => song.id === updatedSong.id ? updatedSong : song)
    );
  }

  deleteSong(id: number) {
    this._songs.update(songs => songs.filter(song => song.id !== id));
  }

  toggleFavorite(id: number) {
    this._songs.update(songs =>
      songs.map(song =>
        song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
      )
    );
  }
}
