import { useContext } from "react"
import { InputBox } from "./InputBox"
import { MessageBubble } from "./MessageBubble"
import { ChatContext } from "../../context/ChatContext";

  
export const ChatInterface = () => {
    const {messages} = useContext(ChatContext);
  return (
    <div className="text-white ">
        <div className="pt-20">
            <div className="flex flex-col justify-center items-center p-4">
                <div className="pb-4">
                    <svg className="text-[#4f46e5] w-20 text-primary" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM10 16.5V7.5L16 12L10 16.5Z" fill="currentColor"></path>
                    </svg>
                </div>
                <h1 className="text-4xl font-semibold pb-2">Bienvenido a CineAI</h1>
                <p className="text-sm w-110 text-center text-gray-400">Pregúntame lo que desees sobre películas, actores o directores. Estoy aquí para ayudarte a descubrir tu próxima pelicula favorita</p>
            </div> 
            <div>

            </div>
            {messages.map((messages, index) => (
                <MessageBubble
                    key={index}
                    message={messages}
                    isSentByCurrentUser={messages.isSentByCurrentUser}
          />
        ))}
            <InputBox/>
        </div>
    </div>
  )
}
