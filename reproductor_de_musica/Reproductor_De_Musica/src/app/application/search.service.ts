import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Album } from '../domain/models/album.model';
import { Artist } from '../domain/models/artist.model';
import { SearchResult } from '../domain/models/search-result.model';
import { Song } from '../domain/models/song.model';
import { SongRepository } from '../domain/ports/song.repository';

@Injectable({
  providedIn: 'root',
})

export class SearchService {
  constructor(private songRepository: SongRepository) {}

  //Buscar canciones, artistas o álbumes
  public search(query: string): Observable<SearchResult> {
    return this.songRepository.search(query);
  }

  // Obtener las canciones de un álbum
  public getAlbumTracks(albumId: string): Observable<Song[]> {
    return this.songRepository.getAlbumTracks(albumId);
  }

  // Obtener las canciones de un artista
  public getRecommendations(artistIds: string[]): Observable<Artist[]> {
    return this.songRepository.getRecommendations(artistIds);
  }

  // Obtener las canciones top de un artista
  public getArtistTopTracks(artistId: string): Observable<Song[]> {
    return this.songRepository.getArtistTopTracks(artistId);
  }

  // Obtener los álbumes de un artista
  public getArtistAlbums(artistId: string): Observable<Album[]> {
    return this.songRepository.getArtistAlbums(artistId);
  }
}

