import { createContext, useState} from "react";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const sendMessage = (message) => {
        if(message.trim() === "") return;
        setMessages(prev => [...prev, { text: message, timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), isSentByCurrentUser: true }]);
    }
    return (
        <ChatContext.Provider value={{ messages, sendMessage }}>
            {children}
        </ChatContext.Provider>
    )   
}