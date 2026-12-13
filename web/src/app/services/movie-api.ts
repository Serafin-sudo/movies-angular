import { inject, Injectable } from '@angular/core';
import { Movie } from '../models/Movie';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { StreamingChannel } from '../models/StreamingChannel';

@Injectable({
    providedIn: 'root'
})
export class MovieApi {
    readonly API_URL: string = 'http://localhost:8000/api/v1'
    private http: HttpClient = inject(HttpClient)
    
    constructor() { }

    getMovieList(): Observable<Movie[]> {
        return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
    }

    getChannelList(): Observable<StreamingChannel[]> {
        return this.http.get<StreamingChannel[]>(`${this.API_URL}/streaming-channels/`);
    }

    addMovie(movie: Movie): Observable<Movie> {
        return this.http.post<Movie>(`${this.API_URL}/movies/`, movie);
    }

    deleteMovie(movieId: number): Observable<Movie> {
        return this.http.delete<Movie>(`${this.API_URL}/movies/${movieId}/`)
    }

    updateMovie(movie: Movie): Observable<Movie> {
        return this.http.patch<Movie>(`${this.API_URL}/movies/${movie.id}/`, movie);
    }

}
