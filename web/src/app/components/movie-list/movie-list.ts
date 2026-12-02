import { Component, OnDestroy, OnInit } from '@angular/core';
import { Movie } from '../../models/Movie';
import { MovieApi } from '../../services/movie-api';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  imports: [],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html'
})
export class MovieList implements OnInit, OnDestroy {
  movieList!: Movie[];
  private subscription: Subscription = new Subscription();
  constructor(private api: MovieApi) {}
  ngOnInit(): void {
    this.onGetMovieList();
  }
  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movieList: Movie[]): void => {
          this.movieList = movieList;
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Cannot connect to API: Error: ${e.status} - ${e.message}`);
        }
      })
    );
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}