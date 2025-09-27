import {
  Component,
  inject,
  signal,
  ChangeDetectionStrategy,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicService } from './services/music.service';
import { Song } from './models/song.model';
import { SongFormComponent } from './song-form/song-form.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SongFormComponent],
})
export class App {
  private musicService = inject(MusicService);

  songs = this.musicService.songs;
  isModalOpen = signal(false);
  editingSong = signal<Song | null>(null);
  showFavorites = signal(false);

  favoriteCount = computed(
    () => this.songs().filter((s) => s.isFavorite).length
  );

  displaySongs = computed(() => {
    if (this.showFavorites()) {
      return this.songs().filter((song) => song.isFavorite);
    }
    return this.songs();
  });

  openAddModal(): void {
    this.editingSong.set(null);
    this.isModalOpen.set(true);
  }

  openEditModal(song: Song): void {
    this.editingSong.set(song);
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.editingSong.set(null);
  }

  handleSave(
    songData: Omit<Song, 'id' | 'isFavorite'> & { id: number | null }
  ): void {
    if (songData.id) {
      // Update
      const originalSong = this.songs().find((s) => s.id === songData.id);
      const updatedSong: Song = {
        id: songData.id,
        title: songData.title,
        grupo: songData.grupo,
        integrantes: songData.integrantes,
        imagenalbum: songData.imagenalbum,
        archivoMp3: songData.archivoMp3,
        isFavorite: originalSong?.isFavorite ?? false,
      };
      this.musicService.updateSong(updatedSong);
    } else {
      // Add
      const { id, ...newSong } = songData;
      this.musicService.addSong(newSong);
    }
    this.closeModal();
  }

  handleDelete(id: number): void {
    if (confirm('Are you sure you want to delete this song?')) {
      this.musicService.deleteSong(id);
    }
  }

  handleToggleFavorite(id: number): void {
    this.musicService.toggleFavorite(id);
  }

  toggleFavoritesView(): void {
    this.showFavorites.update((v) => !v);
  }
}
