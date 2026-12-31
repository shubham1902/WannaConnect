import { useState } from 'react'
import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import io from 'socket.io-client'

import './App.css'
const socket = io('https://wannaconnect-u2w8.onrender.com/');
function App() {
  const [userId, setUserId] = useState('');
  const [registeredId, setRegisteredId] = useState('');
  const [recipientId, setRecipientId] = useState('');
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receive_message", (msg) => {
      setMessages((prevMessages) => [...prevMessages, msg]);
    });
    return () => {
      socket.off("receive_message");
    }
  }, []);
  function registerUser() {
    const cleanId = userId.trim();
    if (!cleanId) return;
    socket.emit('register_user', cleanId);
    setRegisteredId(cleanId);
  }
// function sendMessage(message) {
  
//   socket.emit("send_message",recipientId, message );
//    setMessages((prevMessages) => [...prevMessages, message]);
// setText('');
// }
function sendMessage() {
    const cleanRecipient = recipientId.trim();
    if (!cleanRecipient || !text.trim()) return;

    // 2 alag arguments (bina curly braces), server.js ke match mein
    socket.emit('send_message', cleanRecipient, text);
    setMessages((prevMessages) => [...prevMessages, `You -> ${cleanRecipient}: ${text}`]);
    setText('');
  }
  return (
    <>
    <div className="App">
      <div>
        <input
          placeholder="Your User ID (e.g. userA)"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button onClick={registerUser}>Register</button>
        {registeredId && <span> Registered as: {registeredId}</span>}
      </div>

      <div>
        <input
          placeholder="Recipient ID (e.g. userB)"
          value={recipientId}
          onChange={(e) => setRecipientId(e.target.value)}
        />
      </div>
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
