import React, { useState, Fragment } from 'react';

//Imágenes de las canciones populares

import michaelJ from '../img/michael.jpeg';
import bensonB from '../img/benson.png';
import adeleB from '../img/adele.jpeg';
import queenM from '../img/queen.jpeg';
import anaG from '../img/anag.jpg';
import haAsh from '../img/haash.jpeg';
import luisMiguel from '../img/luismi.jpg';
import guitarLibrary from '../img/guitar_3659784.png';
import thewayMJ from '../img/theway_michael.jpg';
import beautifulBenson from '../img/beautifulthings_benson.jpg';
import skyfallAdele from '../img/skyfall_adele.jpg';
import anotheroneQueen from '../img/anotherOne_queen.jpeg';
import lunaAna from '../img/luna_ana.jpg';
import misalidaHaAsh from '../img/misalida_haash.jpg';
import palabrahonorLuis from '../img/palabradehonor_luismi.jpg';
import dontstoptillMJ from '../img/tillgetenough_mj.jpg';
import slowdownBenson from '../img/slowitdown_benson.jpg';
import helloAdele from '../img/hello_adele.jpeg';
import ayamorAna from '../img/ayamor_ana.jpg';
import exverdadHaAsh from '../img/exdeverdad_haash.jpeg';
import fiebreLuis from '../img/fiebredeamor_luismi.jpeg';

import './SearchResults.css';

function SearchResults({ songsFound, onLibraryClick }) {
    const popularSongs = [
        {id: 'billie jean', title: 'Billie Jean', img: michaelJ },
        {id: 'wanted man', title: 'Wanted Man', img: bensonB },
        {id: 'rolling in the deep', title: 'Rolling in the Deep', img: adeleB },               
        {id: 'bohemian rhapsody', title: 'Bohemian Rhapsody', img: queenM },
        {id: 'quien como tu', title: 'Quién Como Tú', img: anaG },           
        {id: 'no fue lo que hiciste', title: 'No fue lo que hiciste', img: haAsh },
        {id: 'ahora te puedes marchar', title: 'Ahora te puedes marchar', img: luisMiguel },
        {id: 'the way you make me feel', title: 'The Way You Make Me Feel', img: thewayMJ },
        {id: 'beautiful things', title: 'Beautiful Things', img: beautifulBenson },
        {id: 'skyfall', title: 'Skyfall', img: skyfallAdele },
        {id: 'another one bites the dust', title: 'Another One Bites The Dust', img: anotheroneQueen },
        {id: 'luna', title: 'Luna', img: lunaAna },
        {id: 'mi salida contigo', title: 'Mi Salida Contigo', img: misalidaHaAsh },
        {id: 'palabra de honor', title: 'Palabra de Honor', img: palabrahonorLuis },
        {id: 'don\'t stop til you get enough', title: 'Don\'t Stop Til You Get Enough', img: dontstoptillMJ },
        {id: 'slow it down', title: 'Slow It Down', img: slowdownBenson },
        {id: 'hello', title: 'Hello', img: helloAdele },
        {id: 'ay amor', title: 'Ay Amor', img: ayamorAna },
        {id: 'ex de verdad', title: 'Ex de Verdad', img: exverdadHaAsh },
        {id: 'fiebre de amor', title: 'Fiebre de Amor', img: fiebreLuis }
    ];
    
    const [ searchSong, setSearchSong ] = useState({
        song: '',
    });

    const getFilteredSongs = () => {
        const { song } = searchSong;
        return popularSongs.filter(s => s.title.toLowerCase().includes(song.toLowerCase()));
    }

    const handleSearch = (e) => {
        e.preventDefault();
        
        const filteredSongs = getFilteredSongs();
        console.log(filteredSongs);
    }

    const handleResults = () => {
        const filteredSongs = getFilteredSongs();
        const matchedSong = filteredSongs.find(item => item.id);

        const idSong = matchedSong.id;

        return(idSong);
    }

    return (
        <Fragment>
            <article className='search__container'>
                <h2>Canciones Populares</h2>
                <form className='search__input' onSubmit={handleSearch}>
                    <input 
                        type='text' 
                        placeholder='Buscar canción...' 
                        className='search__input'
                        value={searchSong.song}
                        onChange={(e) => setSearchSong({...searchSong, song: e.target.value})}
                    />
                    <button className='search__btn' type='submit' onClick={() => songsFound(handleResults())}>
                        BUSCAR
                    </button>
                </form>
            </article>
            
            <section className='popular__songs--list'>
                {popularSongs.map(song => {
                    const { id, title, img } = song;
                    const songFound = getFilteredSongs().find(s => s.id === id);

                    return (
                        <article key={id} className={songFound ? 'popular__song--selected' : 'popular__song'}>
                            <img src={img} alt={title} className='popular__song--img'/>
                            <div className='popular__song--info'>
                                <h3 className='popular__song--title'>{title}</h3>
                            </div>
                            <img className='library__icon' src={guitarLibrary} alt='Agregar a biblioteca' onClick={() => onLibraryClick(({id: id, title: title, img:img}))}/>
                        </article>
                    )
                })}
            </section>
        </Fragment>
    )
}

export default SearchResults;