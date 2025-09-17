
import Sidebar from './components/Sidebar'
import Display from './components/Display'
import Player from './components/Player'
import { PlayerContext } from './context/Playercontext'
import React, { useContext } from 'react';


const App = () => {
  const{audioRef,track}= useContext(PlayerContext);
  return (
    <div className='h-screen bg-black'>
      
      <div className='flex h-[90%]'>
        <Sidebar />
        <Display />
      </div>
      <div >
        <Player />
        <audio ref={audioRef} src={track.file} preload='auto'></audio>
      </div>
    </div>
  )
}

export default App
