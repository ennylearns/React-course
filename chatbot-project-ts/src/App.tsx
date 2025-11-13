import { useState, useEffect } from 'react'
import ChatMessages from './components/ChatMessages.jsx'
import ChatInput from './components/ChatInput.jsx'
import { chatbot } from 'supersimpledev'
import RobotImg from './assets/robot.png'

import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')!) ||  []);

  useEffect(() => {
    chatbot.addResponses({
      'What is your name?': 'My name is robot',
      'When were you born': 'I was born yesterday'
    })
  }, []);
  // const [chatMessages, setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const title = `${chatMessages.length} messages`;

  return(
    <div className="app">
      <title>{chatMessages.length > 0
      ? title
      : "Chatbot Project"
      }</title>
      <link rel="icon"  href={RobotImg} />
      <ChatMessages 
        chatMessages={chatMessages}
      />
      {chatMessages.length === 0 
        && 
        <p className="welcome-message">
          Welcome to the chatbot project! 
          Send a message using the text below
        </p>
      }
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  )
}

export default App
