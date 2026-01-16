import React from 'react'
import {Routes, Route, BrowserRouter as Router  } from "react-router-dom";
import Homepage from './Pages/Homepage';
import SermonPageGen from './Pages/SermonPageGen';
import News1 from './Pages/News1';

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Homepage/>}/>
          <Route path='/Sermons' element={<SermonPageGen/>}/>
          <Route path='/news1' element={<News1/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
