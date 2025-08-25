import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Geocaching from './components/Geocaching';
import SortingGame from './components/SortingGame';
import FunFacts from './components/FunFacts';
import AboutMe from './components/AboutMe';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/geocaching" component={Geocaching} />
            <Route path="/sorting-game" component={SortingGame} />
            <Route path="/fun-facts" component={FunFacts} />
            <Route path="/about-me" component={AboutMe} />
          </Switch>
        </main>
      </div>
    </Router>
  );
}

export default App;
