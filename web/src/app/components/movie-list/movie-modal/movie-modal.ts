import { Component, ElementRef, EventEmitter, InputSignal, Output, ViewChild, effect, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { StreamingChannel } from '../../../models/StreamingChannel';
import { Movie } from '../../../models/Movie';

declare const bootstrap: any;

@Component({
    selector: 'app-movie-modal',
    imports: [ReactiveFormsModule],
    templateUrl: './movie-modal.html',
    styleUrl: './movie-modal.css'
})
export class MovieModal {

    @ViewChild('modalElement') modalElement!: ElementRef<HTMLElement>;

    addMovieForm: FormGroup;
    channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();
    movie = input<Movie | null>(null);

    @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();
    @Output() editMovieEvent: EventEmitter<Movie> = new EventEmitter();

    constructor(private formBuilder: FormBuilder) {
        this.addMovieForm = this.formBuilder.group({
            title: [''],
            subtitle: [''],
            director: [''],
            description: [''],
            streaming_channel: [null],
        });

        effect(() => {
            const movie = this.movie();
            if (movie) {
                this.addMovieForm.patchValue(movie);
            } else {
                this.addMovieForm.reset({ streaming_channel: null });
            }
        });
    }

    onSubmit(): void {
        const movie = this.movie();
        if (movie) {
            this.editMovieEvent.emit({ ...movie, ...this.addMovieForm.value });
        } else {
            this.addMovieEvent.emit(this.addMovieForm.value);
        }
        this.closeModal();
    }

    private closeModal(): void {
        const el = this.modalElement.nativeElement;
        const instance = bootstrap.Modal.getInstance(el) ?? new bootstrap.Modal(el);
        instance.hide();
    }
}