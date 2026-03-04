import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css"

import "bootstrap/dist/js/bootstrap.bundle.min.js"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';
import NavBar from './components/navbar';
import Jumbotron from './components/jumbotron';
import Footer from './components/footer'

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
  <NavBar />       
    <Jumbotron /> 
    <Home/>
    <Footer/>
</React.StrictMode>,
)
