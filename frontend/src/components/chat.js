import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { chatService } from '../services/api';

const Chat = ({ currentUser, otherUser, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [socket, setSocket] = useState(null);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    // Initialize socket connection
    const socketIo = io('http://localhost:5000', {
      transports: ['websocket']
    });
    setSocket(socketIo);
    socketRef.current = socketIo;

    // Join with user ID
    socketIo.emit('user-join', currentUser.id);

    // Load messages
    loadMessages();

    // Listen for new messages
    socketIo.on('receive-message', (data) => {
      if (data.from === otherUser.id) {
        setMessages(prev => [...prev, {
          sender: data.from,
          content: data.message,
          createdAt: data.timestamp,
          type: 'text'
        }]);
        // Mark as read
        chatService.markAsRead(otherUser.id);
      }
    });

    return () => {
      socketIo.disconnect();
    };
  }, [currentUser.id, otherUser.id]);

  const loadMessages = async () => {
    try {
      const response = await chatService.getMessages(otherUser.id);
      setMessages(response.data.messages);
      // Mark messages as read
      await chatService.markAsRead(otherUser.id);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      receiverId: otherUser.id,
      content: newMessage,
      type: 'text'
    };

    try {
      // Save to database
      const response = await chatService.sendMessage(messageData);
      
      // Emit via socket
      socketRef.current.emit('send-message', {
        to: otherUser.id,
        from: currentUser.id,
        message: newMessage,
        timestamp: new Date().toISOString()
      });

      setMessages(prev => [...prev, response.data.message]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>Chat with {otherUser.name}</h3>
        <button onClick={onClose} className="close-chat-btn">×</button>
      </div>
      
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender === currentUser.id ? 'sent' : 'received'}`}
          >
            <div className="message-content">{msg.content}</div>
            <div className="message-time">{formatTime(msg.createdAt)}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={sendMessage} className="chat-input-form">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button type="submit" className="send-btn">Send</button>
      </form>
    </div>
  );
};

export default Chat;