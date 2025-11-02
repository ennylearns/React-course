import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import loadingSpinner from '../assets/loading-spinner.gif';
import './ChatInput.css';
import dayjs from 'dayjs';

function ChatInput({ chatMessages, setChatMessages }) {
  const [ inputText, setInputText ] = useState('');
  const [ isLoading, setIsLoading] = useState(false);


  function saveInputText(event) {
    setInputText(event.target.value);
  };

  async function sendMessage() {          
    setIsLoading(true);

    const newChatMessages = [
      ...chatMessages, {
          message: inputText,
          sender: "user",
          id: crypto.randomUUID(),
          time: dayjs().valueOf(),
      }, {
          message: <img 
              src={loadingSpinner} 
              className="loading-spinner"
              />,
          sender: "robot",
          id: "loadMsg"
    }];

    setChatMessages(newChatMessages);
    setInputText('');

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages.filter((msg) => msg.id != "loadMsg"), {
          message: response,
          sender: "robot",
          id: crypto.randomUUID(),
          time: dayjs().valueOf(),
        }
    ]);

    setIsLoading(false);
  }

  function clearChatMessages() {
    setChatMessages([]);
  }

  return(
    <div className="chat-input-container">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30" 
        onChange={saveInputText}
        value={inputText}
        disabled={isLoading}
        className="chat-input"
      />
      <button 
        onClick={sendMessage}
        disabled={isLoading || inputText.trim() === ''}
        className="send-button"
      >
        Send
      </button>
      <button
        onClick={clearChatMessages}
        className='clear-button'
      >
        Clear
      </button>
    </div>
  );
};

export default ChatInput;