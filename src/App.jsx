import React, { useContext } from 'react'
import './App.css'
import va from './assets/ai.png'
import { CiMicrophoneOn } from "react-icons/ci";
import { dataContext } from './context/context';
import speakingtext from '../src/assets/speak.gif'
import speakingai from '../src/assets/aiVoice.gif'

const App = () => {
  const {  recognition, listening, transcript , speaking , setSpeaking , prompt,  responseAi ,  setResponseAi ,setPrompt} = useContext(dataContext);
  
  return (
    <>
      <div className='main'>
        <img src={va} alt="" id='shifra' />
        <span>
          I'm Shifra, Your Advanced Virtual Assistant
        </span>
        
        {!speaking ?  <button onClick={() => {
          if (!listening && recognition) {
           setPrompt("Listening...")
           setSpeaking(true);
           setResponseAi(false);

            recognition.start();
          }
        }}>  
          {listening ? "Listening..." : "Click here"} <CiMicrophoneOn />
        </button>
        : <div className='response'>
          {
            !responseAi ? 
            <img src={speakingtext} alt=""  id='speak'/>:
            <img src={speakingai} alt=""  id='aigif'/>
          }

<p>{prompt}</p>

          </div>
        
        }
        
        {listening && <p style={{ color: 'green' }}>🎤 Mic is ON - Speak now...</p>}
      </div>
    </>
  )
}

export default App