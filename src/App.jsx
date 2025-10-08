import { ChatInterface } from "./components/Chat/ChatInterface"
import { InputBox } from "./components/Chat/InputBox"
import { Header } from "./components/Header"


function App() {
  

  return (
    <div className="min-h-screen bg-neutral-950">
      <Header/>
      <ChatInterface/>
      <InputBox/> 
    </div>
  )
}

export default App
