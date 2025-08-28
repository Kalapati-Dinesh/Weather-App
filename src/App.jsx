import React from 'react'
import { Weather } from './components/Weather'
import { HashRouter as Router } from "react-router-dom";


const App = () => {
  return (
    <div className="app">
      <Weather />
    </div>
  )
}

export default App