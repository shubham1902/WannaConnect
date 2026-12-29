import { useState } from 'react'
import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import io from 'socket.io-client'

import './App.css'
const socket = io('http://localhost:3000');
function App() {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
 
  useEffect(() => {
    socket.on("chat_message", (msg) => {
      setMessages((prevMessages) => [...prevMessages, msg]);
    });
    return () => {
      socket.off("chat_message");
    }
  }, []);
function sendMessage(message) {
  
  socket.emit("chat_message", message);
   setMessages((prevMessages) => [...prevMessages, message]);
setText('');
}
  return (
    <>
    <div className="App">
      <input value={text} onChange={(e) => setText(e.target.value)} />

<button onClick={() => {
 sendMessage(text);
}}>Send</button>

<div>
  {messages.map((msg, index) => (
    <div key={index}>{msg}</div>
  ))}
</div>
    
    </div>


    
     
    </>
  )
}

export default App
