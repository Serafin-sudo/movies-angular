import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Movie } from '../../models/Movie';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItem } from './movie-item/movie-item';

@Component({
    imports: [MovieItem],
    selector: 'app-movie-list',
    styleUrl: './movie-list.css',
    templateUrl: './movie-list.html'
})
export class MovieList implements OnInit, OnDestroy {

    movieList = signal<Movie[]>([]);
    private subscription: Subscription = new Subscription();
    constructor(private api: MovieApi) {}

    ngOnInit(): void {
        this.onGetMovieList();
    }

    onGetMovieList(): void {
        this.subscription.add(
            this.api.getMovieList().subscribe({
                next: (movieList: Movie[]): void => {
                    this.movieList.set(movieList);
                },
                error: (e: HttpErrorResponse) => {
                    throw Error(`Cannot connect to API: Error: ${e.status} - ${e.message}`);
                }
            })
        );
    }

    onDeleteMovie(movieId: number): void {
        this.subscription.add(
            this.api.deleteMovie(movieId).subscribe({
                error: (e: HttpErrorResponse) => {
                    throw Error(`Cannot connect to API: Error: ${e.status} - ${e.message}`);
                },
                complete: () => {
                    this.onGetMovieList();
                }
            })
        );
    }

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }
}
