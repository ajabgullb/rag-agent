import { useSelector } from 'react-redux';
import { type RootState } from '@/store/store';
import { useEffect } from 'react';

const ChatMessage = () => {
  const chat = useSelector((state: RootState) => state.chat);
  const url = import.meta.env.VITE_URL_PATH;

  const fetchingResponse = async () => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json()
      console.log("Response: ", data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  useEffect(() => {
    fetchingResponse()
  }, [])

  return (
    chat.responseMessage === "" ? (
      <div className="min-h-screen w-full text-gray-400">

      <div className="container mx-auto px-4 py-64 max-w-4xl min-h-full flex flex-col">
        <div className="flex-1 flex flex-col justify-center items-center text-center ">

          <div className="text-4xl md:text-5xl font-bold text-gray-200 mb-6">
            Welcome, User!
          </div>

          <p className="text-xl md:text-2xl text-gray-400">
            What's on your mind today?
          </p>

          </div>
        </div>
      </div>
    ) : (
        <div className="min-h-screen w-full text-gray-400">

        <div className="container mx-auto px-4 py-64 max-w-4xl min-h-full flex flex-col">
          <div className="flex-1 flex flex-col justify-center items-center text-center ">

            <div className="text-4xl md:text-5xl font-bold text-gray-200 mb-6">
              {chat.responseMessage}
            </div>

          </div>
        </div>
      </div>
    )
  );
};

export default ChatMessage;
