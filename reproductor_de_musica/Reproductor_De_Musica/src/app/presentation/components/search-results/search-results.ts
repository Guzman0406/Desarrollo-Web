import { Component, EventEmitter, Input, Output, HostListener } from '@angular/core';
import { Album } from '../../../domain/models/album.model';
import { Artist } from '../../../domain/models/artist.model';
import { Song } from '../../../domain/models/song.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.html',
  styleUrls: ['./search-results.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class SearchResultsComponent {
  @Input() songs: Song[] = [];
  @Input() artists: Artist[] = [];
  @Input() albums: Album[] = [];

  @Output() songSelected = new EventEmitter<Song>();
  @Output() albumSelected = new EventEmitter<string>();
  @Output() artistSelected = new EventEmitter<string>();
  @Output() loadMore = new EventEmitter<void>();

  onSongClick(song: Song): void {
    this.songSelected.emit(song);
  }

  onAlbumClick(album: Album): void {
    this.albumSelected.emit(album.id);
    window.scrollTo(0, 0);
  }

  onArtistClick(artist: Artist): void {
    this.artistSelected.emit(artist.id);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
      this.loadMore.emit();
    }
  }
}
