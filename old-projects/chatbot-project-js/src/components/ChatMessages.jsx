import { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage.jsx';
import './ChatMessages.css';

function useAutoScroll(dependencies) {
  const Ref = useRef(null);

  useEffect(() => {
    const containerElem = Ref.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
  }, [dependencies]);

  return(Ref);
}

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useAutoScroll(chatMessages);

  return(
    <div 
      className="chat-messages-container"
      ref={chatMessagesRef}
    > 
      {chatMessages.map((chatMessage) => {
        return(  
          <ChatMessage 
            message={chatMessage.message}
            sender={chatMessage.sender}
            time={chatMessage.time}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
};

export default ChatMessages;