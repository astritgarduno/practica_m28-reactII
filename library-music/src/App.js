import React, { useState, useEffect } from 'react';
import Header from "./components/Header/index.js";
import Songs from "./components/Songs/index.js";
import './App.css';
import SearchResults from './components/SearchResults/index.js';
import SongsSelected from './components/SongSelected/index.js';

function App() {
  const [selectedArtist, setSelectedArtist] = useState(null);

  const handleArtistClick = (artistName) => {
    setSelectedArtist(artistName);
  };

  const [handleResults, setHandleResults] = useState(null);

  const results = (popularSongs) => {
    setHandleResults(popularSongs);
  }

  const [librarySongs, setLibrarySongs] = useState(() => {
    const savedLibrary = localStorage.getItem('library');
    return savedLibrary ? JSON.parse(savedLibrary) : [];
  });

  useEffect(() => {
    localStorage.setItem('library', JSON.stringify(librarySongs));
    console.log('Actualizando biblioteca...')
  }, [librarySongs]);

  const songAdded = (song) => {
    setLibrarySongs((prevSongs) => {
      const songExists = prevSongs.some((item) => item.id === song.id);
      return songExists ? prevSongs : [...prevSongs, song];
    });
  }

  const deleteSong = (id) => {
    setLibrarySongs((prevSongs) => prevSongs.filter((song) => song.id !== id));
  }

  return (
    <>
      <div className='App'>
        <Header 
          onArtistClick={handleArtistClick} 
          librarySongs={librarySongs}
          onDeleteSong={deleteSong}
        />
        <SearchResults songsFound={results} onLibraryClick={songAdded}/>
        <article className='info__details'>
          <Songs selectedArtist={selectedArtist}/>
          <SongsSelected handleResults={handleResults}/>
        </article>
      </div>
    </>
  )
};

export default App;
