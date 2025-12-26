import React,{useEffect,useContext, use} from 'react';
import { BrowserRouter as Router,Route } from 'react-router-dom';
import Signup from './Pages/Signup';
import {Context, FirebaseContext} from './store/FirebaseContext';
import './App.css';
import Login from './Pages/Login';
import {AuthContext} from './store/FirebaseContext';

/**
 * ?  =====Import Components=====
 */
import Home from './Pages/Home';

function App() {
  const {setUser} =useContext(AuthContext);
  const {firebase} =useContext(FirebaseContext);
  useEffect(()=>{
    firebase.auth().onAuthStateChanged((user)=>{
      setUser(user);
    })
  })
  return (
    <div>
      <Router>
        <Route exact path="/" component={Home} />
        <Route exact path="/home" component={Home} />
        <Route exact path="/signup" component={Signup} />
        <Route exact path="/login" component={Login} />
      </Router>
    </div>
  );
}

export default App;
