import React from 'react'

export const MessageBubble = ({isSentByCurrentUser,message}) => {
  return (
   
    <div
      className={`flex mb-2 mx-40 ${
        isSentByCurrentUser ? 'justify-end ' : 'justify-start'
      }`}
    >
      <div
        className={`rounded-xl p-3 max-w-[70%] break-words ${
          isSentByCurrentUser
            ? 'bg-[#111011] text-gray-300'
            : 'bg-[#4f46e5] text-white'
        }`}
      >
        <p>{message.text}</p>
        <span className="text-xs text-right mt-1 opacity-70 block">
          {message.timestamp}
        </span>
      </div>
    </div>
  )
}

