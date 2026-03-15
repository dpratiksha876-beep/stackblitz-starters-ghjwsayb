import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <h1>Movie Explorer</h1>

  <div class="search-box">
    <input type="text" placeholder="Search Movie" [(ngModel)]="searchText">
  </div>

  <h2>Movie List</h2>

  <div *ngFor="let movie of filteredMovies()" class="movie-card">
    <p>
      {{movie.title | uppercase}} ({{movie.year}})
      <button (click)="showDetails(movie)">View Details</button>
    </p>
  </div>

  <div *ngIf="selectedMovie" class="details">
    <h2>Movie Details</h2>

    <p><b>Title:</b> {{selectedMovie.title}}</p>
    <p><b>Year:</b> {{selectedMovie.year}}</p>
    <p><b>Genre:</b> {{selectedMovie.genre}}</p>
    <p><b>Director:</b> {{selectedMovie.director}}</p>
  </div>
  `,
  styles: [
    `
  body{
    font-family: Arial;
    background:#f4f4f4;
    text-align:center;
  }

  h1{
    background:#2c3e50;
    color:white;
    padding:15px;
  }

  input{
    padding:8px;
    width:250px;
    margin:10px;
  }

  .movie-card{
    background:white;
    margin:10px auto;
    padding:10px;
    width:60%;
    box-shadow:0 2px 5px rgba(0,0,0,0.2);
  }

  button{
    padding:5px 10px;
    background:#3498db;
    border:none;
    color:white;
    cursor:pointer;
  }

  button:hover{
    background:#2980b9;
  }

  .details{
    margin-top:20px;
    background:white;
    padding:15px;
    width:60%;
    margin-left:auto;
    margin-right:auto;
    box-shadow:0 2px 5px rgba(0,0,0,0.2);
  }
  `,
  ],
})
export class AppComponent {
  searchText: string = '';

  movies = [
    {
      title: 'Avengers Endgame',
      year: 2019,
      genre: 'Action',
      director: 'Anthony Russo',
    },
    {
      title: 'Avengers Infinity War',
      year: 2018,
      genre: 'Action',
      director: 'Anthony Russo',
    },
    { title: 'Avatar', year: 2009, genre: 'Sci-Fi', director: 'James Cameron' },
    {
      title: 'Titanic',
      year: 1997,
      genre: 'Romance',
      director: 'James Cameron',
    },
  ];

  selectedMovie: any = null;

  filteredMovies() {
    return this.movies.filter((m) =>
      m.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  showDetails(movie: any) {
    this.selectedMovie = movie;
  }
}

bootstrapApplication(AppComponent);
