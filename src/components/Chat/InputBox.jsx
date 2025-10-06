import { SendHorizontal } from 'lucide-react';

export const InputBox = () => {
  return (
    <div className='pt-20'>
        <div className=' flex justify-center bg-[#111011] lg:mx-20 xl:mx-80 rounded-xl'>
            <div className='w-full flex p-2 gap-2 items-center'>
            <textarea
                
                
                placeholder="Pregunta a CineAI..."
                className=" text-gray-300 w-full min-h-[50px] max-h-48 px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all leading-relaxed"
                
      />
            <button className='p-2 cursor-pointer rounded-lg h-fit flex items-center bg-[#4f46e5] hover:bg-[#827ce6] transition'><SendHorizontal color="white" /></button>

            </div>
        </div>
    </div>
  )
}
