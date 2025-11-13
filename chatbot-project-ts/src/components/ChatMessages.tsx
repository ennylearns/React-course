import { useEffect, useRef } from 'react';
import ChatMessage from './ChatMessage.jsx';
import './ChatMessages.css';

type ChatMessagesProps = {
  chatMessages: {
    sender: string,
    message: string,
    id: string,
    time: number,
  }[];
}

function useAutoScroll(dependencies: ChatMessagesProps) {
  const Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerElem = Ref.current;
      if (containerElem) {
        containerElem.scrollTop = containerElem.scrollHeight;
      }
  }, [dependencies]);

  return(Ref);
}

function ChatMessages({ chatMessages }: ChatMessagesProps) {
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