import { ChatMessage, Sidebar, ChatInput } from "../index";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PanelLeft } from "lucide-react";

const Interface = () => {

  return (
    <>
      <div className="flex h-screen w-full bg-[#141313]">
        <Sidebar />

        <main className="flex-1 w-full flex flex-col h-screen">
          <div className="absolute top-4 left-4 z-10">
            <SidebarTrigger asChild>
              <button className="p-2 rounded-md bg-gray-800 text-gray-300 hover:bg-gray-700">
                <PanelLeft className="h-6 w-6" />
              </button>
            </SidebarTrigger>
          </div>
          <div className="flex-1 overflow-y-auto">
            <ChatMessage />
          </div>
          <ChatInput />
        </main>
      </div>
    </>
  );
};

export default Interface;
