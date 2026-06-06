import React, { Fragment } from 'react';

// Cantantes imagenes para ver su información

import michaelInfo from '../img/michael_info.jpg';
import bensonInfo from '../img/benson_info.jpeg';
import adeleInfo from '../img/adele_info.jpeg';
import queenInfo from '../img/queen_info.jpeg';
import anaInfo from '../img/ana_info.jpeg';
import haAshInfo from '../img/ha_ash-info.jpeg';
import luisInfo from '../img/luis_miguel-info.jpeg';

//Íconos de artistas para la sección de artistas principales

import singerMan from '../img/singer_man.png';
import singerWoman from '../img/singer_woman.png';

const Songs = ({ selectedArtist, onArtistClick }) => {
    const songs = [
        {id: 1, information: 'Cantante, compositor, productor y bailarín estadounidense', singer: 'Michael Jackson', img: michaelInfo, genre: 'El Rey del Pop'},
        {id: 2, information: 'Cantautor estadounidense', singer: 'Benson Boone', img: bensonInfo, genre: 'Pop y Pop Rock'},
        {id: 3, information: 'Cantautora y multinstrumentista británica', singer: 'Adele', img: adeleInfo, genre: 'Pop y Soul'},               
        {id: 4, information: 'Banda británica de rock formada en 1970 en Londres', singer: 'Queen', img: queenInfo, genre: 'Rock'},
        {id: 5, information: 'Cantautora y empresaria mexicana, llamada la Diva de América', singer: 'Ana Gabriel', img: anaInfo, genre: 'Pop Latino, Balada Romántica y Música Ranchera'},           
        {id: 6, information: 'Dúo mexicoestadounidense de pop country originario de Lake Charles, Luisiana', singer: 'Ha*Ash', img: haAshInfo, genre: 'Pop Latino y Pop Country'},
        {id: 7, information: 'Cantante y productor mexicano', singer: 'Luis Miguel', img: luisInfo, genre: 'El Sol de México, Balada Romántica, Bolero, Pop Latino y Mariachi'},
    ];

    return (
        <Fragment>
            <article className='song__info' id='songInfo'>
                {!selectedArtist && (
                    <section className='song__info--header'>
                        <div style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
                            <img src={singerMan} alt='Microfono'></img>
                            <h2>ARTISTA</h2>
                            <img src={singerWoman} alt='Microfono'></img>
                        </div>

                        <p className='song__info--text' style={{ display: 'block', width: '100%', textAlign: 'center' }}>
                            Selecciona algún cantante para ver su información
                        </p>
                    </section>
                )}

                {songs.map(song => {
                    if (song.singer === selectedArtist) {
                        return (
                            <>
                                <div className='song__title' style={{ display: 'flex', width: '100%', justifyContent: 'center' }}>
                                    <img src={singerMan} alt='Microfono'></img>
                                    <h2>ARTISTA</h2>
                                    <img src={singerWoman} alt='Microfono'></img>
                                </div>
                                <div className='song__container' style={{ height: '350px', padding: '5px', display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'center'}}>
                                    <img className='song__img' src={song.img} alt={song.singer} style={{width: '200px', height: '160px', borderRadius: '40px'}}/>
                                    <article key={song.id} className='song__info--details' style={{display: 'flex', flexDirection: 'column', width: '100%', padding: '20px', boxSizing: 'border-box'}}>
                                        <h3 className='song__title' style={{color: '#fff', width: '100%', textAlign: 'center', fontFamily: "Elms Sans", fontSize: '20px'}}>{song.singer} </h3>
                                        <p className='song__singer' style={{color: '#fff'}}> {song.information}</p>
                                        <p className='song__time' style={{color: '#fff'}}> {song.genre}</p>
                                    </article>
                                </div>
                            </>
                        );
                    }
                    return null;
                })}
            </article>
        </Fragment>
    )
}; 

export default Songs;