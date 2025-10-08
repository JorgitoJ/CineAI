import { SendHorizontal } from 'lucide-react';
import { useContext, useState } from 'react';
import { ChatContext } from '../../context/ChatContext';


export const InputBox = () => {
  const {sendMessage, loading} = useContext(ChatContext);
  
  const [input, setInput] = useState('');

  
  const handleClick = () => {
    sendMessage(input);
    setInput('');
  }
    

  return (
    <div className='pt-10 pb-4 sticky bottom-0'>
        <div className=' flex justify-center bg-[#111011] lg:mx-20 xl:mx-80 rounded-xl'>
            <div className='w-full flex p-2 gap-2 items-center'>
            <textarea
                typeof='text'
                name='input'
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className=" text-gray-300 disabled:bg-[#080808] w-full min-h-[50px] max-h-48 px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all leading-relaxed"
                disabled={loading}
                placeholder={loading ? "CineAsereBot está pensando…" : "Escribe tu pregunta, asere..."}
            />
            <button className='p-2 cursor-pointer rounded-lg h-fit flex items-center bg-[#4f46e5] hover:bg-[#827ce6] transition' onClick={handleClick}><SendHorizontal color="white" /></button>

            </div>
        </div>
    </div>
  )
}
