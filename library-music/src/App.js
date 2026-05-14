import React, { Component } from 'react';
import Header from "./components/Header/index.js";
import Songs from "./components/Songs/index.js";
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedSinger: null // Guarda el cantante seleccionado
    };

    this.handleSingerClick = this.handleSingerClick.bind(this);
  }

  handleSingerClick(singerName) {
    this.setState({ selectedSinger: singerName});
  }

  componentDidMount() {
    console.log('La app se ha cargado correctamente');
  };

  render() {
    return (
      <>
        <div className='App'>
          <Header onSingerClick={this.handleSingerClick}/>
          <Songs selectedSinger={this.state.selectedSinger}/>
        </div>
      </>
    );
  }
}

export default App;
