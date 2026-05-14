import React, { Component } from 'react';
import michaelJ from '../img/michael.jpeg';
import bensonB from '../img/benson.png';
import adeleB from '../img/adele.jpeg';
import queenM from '../img/queen.jpeg';
import anaG from '../img/anag.jpg';
import haAsh from '../img/haash.jpeg';
import luisMiguel from '../img/luismi.jpg';
import microphone from '../img/microfono-right.png';
import microphone2 from '../img/microfono-left.png';

class Songs extends Component  {
    constructor(props) {
        super(props);
        this.state = {
            songs: [
                {id: 1, title: 'Billie Jean', singer: 'Michael Jackson', img: michaelJ, time: '4:54'},
                {id: 2, title: 'Wanted Man', singer: 'Benson Boone', img: bensonB, time: '2:55'},
                {id: 3, title: 'Rolling in the Deep', singer: 'Adele', img: adeleB, time: '3:49'},
                {id: 4, title: 'Bohemian Rhapsody', singer: 'Queen', img: queenM, time: '5:55'},
                {id: 5, title: 'Quién Como Tú', singer: 'Ana Gabriel', img: anaG, time: '3:34'},
                {id: 6, title: 'No fue lo que hiciste', singer: 'Ha*Ash', img: haAsh, time: '4:02'},
                {id: 7, title: 'Ahora te puedes marchar', singer: 'Luis Miguel', img: luisMiguel, time: '3:15'}
            ]
        };
    }

    render() {
        const { songs } = this.state;
        const { selectedSinger } = this.props;

        const selectedSong = songs.find(song => song.singer === selectedSinger);

        return (
            <article className='song__info'>
                {(!selectedSinger) && (
                    <>
                        <div>
                            <img src={microphone} alt='Microfono'></img>
                            <h2>INFORMACIÓN</h2>
                            <img src={microphone2} alt='Microfono'></img>
                        </div>

                        <p style={{ display: 'block' }}>
                            Selecciona algún cantante para ver su información
                        </p>
                    </>
                )}

                {selectedSong && (
                    <div style={{ height: '200px', padding: '10px', display: 'flex', alignItems: 'center', width: '85%', justifyContent: 'center'}}>
                        <img style={{width: '160px', height: '160px', borderRadius: '40px'}} src={selectedSong.img} alt={selectedSong.singer}></img>
                        <article style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                            <h3 style={{color: '#fff', width: '100%', textAlign: 'center', fontFamily: "Elms Sans"}}>{selectedSong.title}</h3>
                            <p style={{color: '#fff'}}>{selectedSong.singer}</p>
                            <p style={{color: '#fff'}}>{selectedSong.time}</p>
                        </article>
                    </div>
                )}    
            </article>
        );
    }
}

export default Songs;