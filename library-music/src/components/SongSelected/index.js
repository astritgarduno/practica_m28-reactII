import React, { Fragment } from 'react';

// Íconos de micrófono para la sección de información de la canción

import microphone from '../img/microfono-right.png';
import microphone2 from '../img/microfono-left.png';
import guitarLibrary from '../img/guitar_3659784.png';

// Imágenes de las canciones

import michaelJ from '../img/michael.jpeg';
import bensonB from '../img/benson.png';
import adeleB from '../img/adele.jpeg';
import queenM from '../img/queen.jpeg';
import anaG from '../img/anag.jpg';
import haAsh from '../img/haash.jpeg';
import luisMiguel from '../img/luismi.jpg';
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

import './SongSelected.css';

const SongsSelected = ({ handleResults }) => {
    const songsInformation = [
        {id: 'billie jean', title: 'Billie Jean', img: michaelJ, singer: 'Michael Jackson', time: '4:54' },
        {id: 'wanted man', title: 'Wanted Man', img: bensonB, singer: 'Benson Boone', time: '3:21' },
        {id: 'rolling in the deep', title: 'Rolling in the Deep', img: adeleB, singer: 'Adele', time: '4:32' },
        {id: 'bohemian rhapsody', title: 'Bohemian Rhapsody', img: queenM, singer: 'Queen', time: '5:55' },
        {id: 'quien como tu', title: 'Quién Como Tú', img: anaG, singer: 'Ana Gabriel', time: '3:45' },
        {id: 'no fue lo que hiciste', title: 'No fue lo que hiciste', img: haAsh, singer: 'Ha Ash', time: '3:12' },
        {id: 'ahora te puedes marchar', title: 'Ahora te puedes marchar', img: luisMiguel, singer: 'Luis Miguel', time: '4:05' },
        {id: 'the way you make me feel', title: 'The Way You Make Me Feel', img: thewayMJ, singer: 'Michael Jackson', time: '3:48' },
        {id: 'beautiful things', title: 'Beautiful Things', img: beautifulBenson, singer: 'Benson Boone', time: '3:30' },
        {id: 'skyfall', title: 'Skyfall', img: skyfallAdele, singer: 'Adele', time: '4:12' },
        {id: 'another one bites the dust', title: 'Another One Bites The Dust', img: anotheroneQueen, singer: 'Queen', time: '3:25' },
        {id: 'luna', title: 'Luna', img: lunaAna, singer: 'Ana Gabriel', time: '3:10' },
        {id: 'mi salida contigo', title: 'Mi Salida Contigo', img: misalidaHaAsh, singer: 'Ha Ash', time: '3:20' },
        {id: 'palabra de honor', title: 'Palabra de Honor', img: palabrahonorLuis, singer: 'Luis Miguel', time: '3:50' },
        {id: 'don\'t stop til you get enough', title: 'Don\'t Stop Til You Get Enough', img: dontstoptillMJ, singer: 'Michael Jackson', time: '4:15' },
        {id: 'slow it down', title: 'Slow It Down', img: slowdownBenson, singer: 'Benson Boone', time: '3:20' },
        {id: 'hello', title: 'Hello', img: helloAdele, singer: 'Adele', time: '4:00' },
        {id: 'ay amor', title: 'Ay Amor', img: ayamorAna, singer: 'Ana Gabriel', time: '3:15' },
        {id: 'ex de verdad', title: 'Ex de Verdad', img: exverdadHaAsh, singer: 'Ha Ash', time: '3:25' },
        {id: 'fiebre de amor', title: 'Fiebre de Amor', img: fiebreLuis, singer: 'Luis Miguel', time: '3:40' }
    ]

    return (
        <Fragment>
            {!handleResults && (
                <article className='song__info--found' id='songInfo'>  
                    <section className='song__info--header'>
                        <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
                            <img src={microphone} alt='Microfono'></img>
                            <h2>CANCIÓN</h2>
                            <img src={microphone2} alt='Microfono'></img>
                        </div>

                        <p className='song__info--text' style={{ display: 'block', width: '100%', textAlign: 'center' }}>
                            Busca alguna canción para ver su información
                        </p>
                    </section>
                </article>
            )}

            {songsInformation.map(song => {
                if (song.id === handleResults) {
                    return (
                        <>
                            <article className='song__info--found' id='songInfo'>
                                <div className='song__title--selected'>
                                    <img src={microphone} alt='Microfono'></img>
                                    <h2>CANCIÓN</h2>
                                    <img src={microphone2} alt='Microfono'></img>
                                </div>
                                <div className='song__container--selected' style={{ height: '350px', padding: '5px', display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'center'}}>
                                    <img className='song__img--selected' src={song.img} alt={song.singer}/>
                                    <article key={song.id} className='song__info--detail' style={{display: 'flex', flexDirection: 'column', width: '100%', padding: '20px', boxSizing: 'border-box', justifyContent: 'space-between', alignItems: 'center'}}>
                                        <h3 className='song__title--selected' style={{color: '#fff', width: '100%', textAlign: 'center', fontFamily: "Elms Sans", fontSize: '20px'}}>{song.title} </h3>
                                        <p className='song__singer--selected' style={{color: '#fff'}}> {song.singer}</p>
                                        <p className='song__time--selected' style={{color: '#fff'}}> {song.time}</p>
                                    </article>
                                    <img className='library__icon' src={guitarLibrary} alt='Library'/>
                                </div>
                            </article>
                        </>
                    );
                } return null; })}
        </Fragment>
    )
}

export default SongsSelected;