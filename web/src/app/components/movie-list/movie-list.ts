import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Movie } from '../../models/Movie';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItem } from './movie-item/movie-item';
import { MovieModal } from './movie-modal/movie-modal';
import { StreamingChannel } from '../../models/StreamingChannel';

@Component({
    imports: [MovieItem, MovieModal],
    selector: 'app-movie-list',
    styleUrl: './movie-list.css',
    templateUrl: './movie-list.html'
})
export class MovieList implements OnInit, OnDestroy {

    channelList = signal<StreamingChannel[]>([]);
    selectedMovie = signal<Movie | null>(null);
    movieList = signal<Movie[]>([]);
    private subscription: Subscription = new Subscription();
    constructor(private api: MovieApi) {}

    ngOnInit(): void {
        this.onGetMovieList();
        this.onGetChannelList();
    }

    onGetChannelList(): void {
        this.subscription.add(
            this.api.getChannelList().subscribe({
                next: (channelList: StreamingChannel[]): void => {
                    this.channelList.set(channelList);
                },
                error: (e: HttpErrorResponse) => {
                    console.error(`Cannot load channels: ${e.status} - ${e.message}`);
                }
            })
        );
    }

    onSelectMovie(movie: Movie | null): void {
        this.selectedMovie.set(movie);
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

    onAddMovie(movie: Movie) {
        this.subscription.add(
            this.api.addMovie(movie).subscribe({
                error: (e: HttpErrorResponse) => {
                    console.log(e)
                },
                complete: (): void => {
                    this.onGetMovieList();
                }
            })
        )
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

    onUpdateMovie(movie: Movie): void {
        this.subscription.add(
            this.api.updateMovie(movie).subscribe({
                error: (e: HttpErrorResponse) => console.error(e),
                complete: () => this.onGetMovieList()
            })
        );
    }

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }
}
