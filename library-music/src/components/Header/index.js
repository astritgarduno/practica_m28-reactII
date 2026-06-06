import React, { useState, Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Íconos e imágenes para header y artistas

import logo from '../img/listening2.png';
import home from '../img/heart_12249030.png';
import podcast from '../img/microphone_2368393.png';
import library from '../img/guitar_3659784.png';
import library2 from '../img/guitar2.png';
import deleteIcon from '../img/delete_10337403.png';

// Cantantes imagenes para ver su información

import michaelInfo from '../img/michael_info.jpg';
import bensonInfo from '../img/benson_info.jpeg';
import adeleInfo from '../img/adele_info.jpeg';
import queenInfo from '../img/queen_info.jpeg';
import anaInfo from '../img/ana_info.jpeg';
import haAshInfo from '../img/ha_ash-info.jpeg';
import luisInfo from '../img/luis_miguel-info.jpeg';

function Header({ onArtistClick, librarySongs, onDeleteSong }) {
    const artists = [
        {id: 1, singer: 'Michael Jackson', img: michaelInfo},
        {id: 2, singer: 'Benson Boone', img: bensonInfo},
        {id: 3, singer: 'Adele', img: adeleInfo},
        {id: 4, singer: 'Queen', img: queenInfo},
        {id: 5, singer: 'Ana Gabriel', img: anaInfo},
        {id: 6, singer: 'Ha*Ash', img: haAshInfo},
        {id: 7, singer: 'Luis Miguel', img: luisInfo},
    ]

    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <Fragment>
            <header id='main__header'>
                <i className='logo__img'><img src={logo} alt="Logo"/></i>
                <h1>Music Library</h1>                
            </header>

            <nav className='main__navegation'>
                <a className='navegation__link' href="#main__header">
                    <img src={home} alt='Inicio' className='navegation__image'/>
                    INICIO
                </a>
                <a className='navegation__link' href="#songInfo">
                    <img src={podcast} alt='Información' className='navegation__image'/>
                    INFORMACIÓN
                </a>
                <>
                    <div>
                        <p className='navegation__link' onClick={() => setIsOpen(!isOpen)}>
                            {isOpen} BIBLIOTECA <img className='navegation__image' src={library} alt='Biblioteca'/>
                        </p>
                    </div>
                </>   
            </nav>

            <article>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                            style={{
                            overflow: 'hidden',
                            }}
                            >
                                <div className='library__content' style={{padding:'10px'}}>
                                    <h2><img src={library} alt= 'Biblioteca'/> TU BIBLIOTECA <img src={library2} alt= 'Biblioteca'/></h2>
                                    <p>Agrega tu música favorita aquí</p>

                                    <ul style={{display:'grid', gap:'20px', width:'97%', boxSizing:'border-box', justifyContent: 'space-evenly', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                                        {librarySongs.map(song => (
                                            <div key={song.id} style={{display:'flex', flexDirection:'row', alignItems:'center', gap:'10px', justifyContent:'space-between'}}>
                                                <img style={{width: '70px', height: '70px', borderRadius:'5px'}} src={song.img} alt={song.title}/>
                                                <h4 style={{fontSize:'18.72px', fontFamily:'"Elms Sans", sans-serif', color:'#fff'}}>{song.title}</h4>
                                                <img onClick={() => onDeleteSong(song.id)} style={{width: '30px', height: '30px', cursor:'pointer'}} src={deleteIcon} alt='Delete Icon'/>
                                            </div>
                                        ))}
                                    </ul>
                                </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </article>

            <main>
                <h2>Artistas Principales</h2>

                <section className='main__songs' >
                    {artists.map(artist => {
                        const { id, singer, img } = artist;
                        return (
                            <article key={id} className='song' onClick={() => onArtistClick(singer)} href="#songInfo">
                                <img src={img} alt={singer}/>
                                <h3>{singer}</h3>
                            </article>
                        );
                    })}
                </section>
            </main>
        </Fragment>
    );
};

export default Header;