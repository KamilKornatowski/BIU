import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const FILMS = [
  { id: 1, title: 'Oppenheimer',       year: 2023, genre: 'Dramat',  rating: 5, watched: true  },
  { id: 2, title: 'Dune: Część druga', year: 2024, genre: 'Sci-Fi',  rating: 4, watched: false },
  { id: 3, title: 'Past Lives',        year: 2023, genre: 'Romans',  rating: 5, watched: true  },
  { id: 4, title: 'Poor Things',       year: 2023, genre: 'Komedia', rating: 4, watched: false },
];


const GENRE_COLORS = {
  'Dramat': '#ff4d4d', 
  'Sci-Fi': '#4d94ff', 
  'Romans': '#2ecc71', 
  'Komedia': '#f1c40f', 
};

function App({films = FILMS}) {
  const [count, setCount] = useState(0)
  const watchedList = films.filter(film => film.watched);
  const notWatchedList = films.filter(film => !film.watched);


  return (
    <main>
    <FilmList title='Obejrzane' films={watchedList}></FilmList>
    <br></br>
    <FilmList title='Nieobejrzane' films={notWatchedList}></FilmList>
    </main>
  )
}

function FilmList({title, films}) {
  return (
    <>
      <h2>{title}</h2>

      {films.map((film) => (
        <FilmCard 
          key={film.id} 
          {...film} 
        />
      ))}
      </>
    )
}



function RatingStars({ rating = 3 }) {
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return(
    <span>{stars}</span>
  )
}

function FilmCard({title,year,genre,rating,watched}) {


  return (
    <div>
    <h3>{title} {year}</h3>
    <GenreBadge genre={genre}></GenreBadge>
    <br></br>
    <RatingStars rating={rating}></RatingStars>

    <WatchedBadge watched={watched}></WatchedBadge>

    </div>
  )

}

function GenreBadge({genre}) {

  const backgroundColor = GENRE_COLORS[genre] ?? '#ddd';
  return (

    <span style={{backgroundColor}}>{genre}</span>
  )
}

function WatchedBadge ({watched}) {
  if(!watched) return null;
  
  return(
    <p>✓ Obejrzany</p>
  )
}

export default App
