import React, { Component } from 'react';
import logo from '../img/listening2.png';
import home from '../img/heart_12249030.png';
import podcast from '../img/microphone_2368393.png';
import library from '../img/guitar_3659784.png';
import michael from '../img/michael.jpeg';
import benson from '../img/benson.png';
import adele from '../img/adele.jpeg';
import queen from '../img/queen.jpeg';
import ana from '../img/anag.jpg';
import haash from '../img/haash.jpeg';
import luismiguel from '../img/luismi.jpg';

class Header extends Component  {
    render() {
        const { onSingerClick } = this.props; 
        return (
            <>
                <header>
                    <i className='logo__img'><img src={logo} alt="Logo"/></i>
                    <h1>Music Library</h1>                
                </header>

                <nav className='main__navegation'>
                    <p><img src={home} alt='Inicio'></img>INICIO</p>
                    <p><img src={podcast} alt='Podcasts'></img>PODCASTS</p>
                    <p><img src={library} alt='Biblioteca'></img>BIBLIOTECA</p>
                </nav>

                <main>
                    <h2>Canciones Principales</h2>

                    <div className='main__songs' id='michael'>
                        <article className='song' onClick={() => onSingerClick('Michael Jackson')}>
                            <img src={michael} alt='Michael Jackson'></img>
                            <h3>MICHAEL JACKSON</h3>
                        </article>

                        <article className='song' id='benson' onClick={() => onSingerClick('Benson Boone')}>
                            <img src={benson} alt='Benson Boone'></img>
                            <h3>BENSON BOONE</h3>
                        </article>

                        <article className='song' id='adele' onClick={() => onSingerClick('Adele')}>
                            <img src={adele} alt='Adele'></img>
                            <h3>ADELE</h3>
                        </article>

                        <article className='song' id='queen' onClick={() => onSingerClick('Queen')}>
                            <img src={queen} alt='Queen'></img>
                            <h3>QUEEN</h3>
                        </article>

                        <article className='song' id='ana'onClick={() => onSingerClick('Ana Gabriel')}>
                            <img src={ana} alt='Ana Gabriel'></img>
                            <h3>ANA GABRIEL</h3>
                        </article>

                        <article className='song' id='haash' onClick={() => onSingerClick('Ha*Ash')}>
                            <img src={haash} alt='Ha*Ash'></img>
                            <h3>HA*ASH</h3>
                        </article>

                        <article className='song' id='luismiguel'onClick={() => onSingerClick('Luis Miguel')}>
                            <img src={luismiguel} alt='Luis Miguel'></img>
                            <h3>LUIS MIGUEL</h3>
                        </article>
                    </div>
                </main>
            </>
        )
    } 
}

export default Header;