import { Component, EventEmitter, InputSignal, Output, input } from '@angular/core';
import { Movie } from '../../../models/Movie';


@Component({
    imports: [],
    selector: 'app-movie-item',
    styleUrl: './movie-item.css',
    templateUrl: './movie-item.html',
})
export class MovieItem {
    
    movie: InputSignal<Movie> = input.required()

    @Output() deleteMovieEvent: EventEmitter<Movie> = new EventEmitter() 
    deleteMovie(): void {
        this.deleteMovieEvent.emit(this.movie());
    }

    @Output() editMovieEvent: EventEmitter<Movie> = new EventEmitter();
    editMovie(): void {
        this.editMovieEvent.emit(this.movie());
    }

}
