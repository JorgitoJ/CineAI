import { CirclePlay } from 'lucide-react';

export const Header = () => {
  return (
    <div className="text-white left-0 p-2 border-b border-b-black shadow">
        <div className="flex pl-1 items-center">
            <div><CirclePlay color='#4D44E3' size={30} /></div>
            <div className="pl-2 font-bold text-2xl">CineAI</div>
        </div>
    </div>
  )
}
