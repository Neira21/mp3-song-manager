import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  effect,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { Song } from '../models/song.model';

@Component({
  selector: 'app-song-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './song-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SongFormComponent {
  song = input<Song | null>();
  save = output<Omit<Song, 'id' | 'isFavorite'> & { id: number | null }>();
  close = output<void>();

  songForm: FormGroup;
  isEditMode = false;

  constructor(private fb: FormBuilder) {
    this.songForm = this.fb.group({
      id: [null],
      title: ['', Validators.required],
      grupo: ['', Validators.required],
      integrantes: ['', Validators.required],
      imagenalbum: [
        '',
        [Validators.required, Validators.pattern('https?://.+')],
      ],
      archivoMp3: [
        '',
        [Validators.required, Validators.pattern('https?://.+')],
      ],
    });

    effect(() => {
      const currentSong = this.song();
      if (currentSong) {
        this.isEditMode = true;
        this.songForm.patchValue({
          ...currentSong,
          integrantes: currentSong.integrantes.join(', '),
        });
      } else {
        this.isEditMode = false;
        this.songForm.reset();
      }
    });
  }

  onSubmit(): void {
    if (this.songForm.valid) {
      const formValue = this.songForm.value;
      const songData = {
        ...formValue,
        integrantes: formValue.integrantes
          .split(',')
          .map((s: string) => s.trim())
          .filter((s: string) => s),
      };
      this.save.emit(songData);
    }
  }

  onClose(): void {
    this.close.emit();
  }
}
