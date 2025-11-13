import robotProfileImage from '../assets/robot.png';
import userProfileImage from '../assets/Enny-money.jpg';
import './ChatMessage.css';
import dayjs from 'dayjs';

type  ChatMessagesProps = {
  sender: string,
  message: string,
  time: number,
}

function ChatMessage({ sender, message, time }: ChatMessagesProps) {
  //const message = props.message;
  //const sender = props.sender;
  //const { message, sender } = props;

  return(
    <div className={
      sender === 'user'
      ? "chat-message-user"
      : "chat-message-robot"
    }>
      {sender === 'robot' && (
          <img 
            src={robotProfileImage}
            className="chat-message-profile" 
          />
      )}
      <div className="chat-message-text">
        {message}
        {time && <div className='time'>{dayjs(time).format('HH:mm')}</div>}
      </div>
      {sender === 'user' && (
        <img 
          src={userProfileImage} 
          className="chat-message-profile"
        />
      )}
    </div>
  ); 
};

export default ChatMessage;