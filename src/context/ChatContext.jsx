import { createContext, useState} from "react";
// import { getOpenAIResponse } from "../services/responseOpenAI";
import { getGroqResponse } from "../services/groq";


export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (message) => {
        if(message.trim() === "") return;

        setMessages(prev => [...prev, { text:message, timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }), isSentByCurrentUser: true }]);
        setLoading(true);


    try {
        console.log("Enviando mensaje a Groq:", message);
        const aiText = await getGroqResponse(message);

        const aiMessage = {
            text: aiText,
            timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
            isSentByCurrentUser: false
        }
        setMessages(prev => [...prev, aiMessage]);
    }
    catch (error) {
        const errorMessage = {
            text: "Lo siento, ha ocurrido un error al procesar tu solicitud.",
            timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
            isSentByCurrentUser: false
        }
        setMessages(prev => [...prev, errorMessage]);
        console.error("Error al obtener la respuesta de OpenAI:", error);
    }
        finally {
        setLoading(false);
        }
    }

    return (
        <ChatContext.Provider value={{ messages, sendMessage, loading }}>
            {children}
        </ChatContext.Provider>
    )   
}