import React, { useEffect, useState } from 'react'
import SketchCanvas from '../components/SketchCanvas'

function Home() {

  return (
    
    <div className="min-vw-100 m-0 p-0">
      <div className='d-flex flex-column justify-content-center align-items-center'>
        <h1>Home</h1>
        <SketchCanvas />
      </div>
    </div>
  )
}

export default Home
