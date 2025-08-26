import { useDispatch } from 'react-redux';
import { addResponseMessage } from '@/store/slices/chatSlice';
import { useState } from 'react';

import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ArrowUp } from "lucide-react";

const ChatInput = () => {
  const [value, setValue] = useState("");
  const dispatch = useDispatch();

  const url = import.meta.env.VITE_URL_PATH

  const fetchingResponse = async () => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: value,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json()
      dispatch(addResponseMessage(data))

      console.log("Response: ", data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
    
  }

  return (
    <div className="w-full max-w-4xl p-4 mx-auto">
      <div className="relative">
        <Input
          type="text"
          placeholder="Type your message..."
          className="w-full h-16 pl-6 pr-20 rounded-full border-2 border-gray-700 bg-[#2a2a2a] text-lg text-gray-200 focus:border-gray-500 focus:ring-gray-500 shadow-xl transition-colors duration-300"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button
          type="submit"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-gray-400 text-gray-900 hover:bg-gray-300 transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
          onClick={() => fetchingResponse()}
        >
          <ArrowUp className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default ChatInput;
