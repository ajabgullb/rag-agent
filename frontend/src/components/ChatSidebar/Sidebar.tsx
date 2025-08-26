import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { History, Settings, MessageSquare, Brain } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

const Sidebar = () => {
  const { isMobile } = useSidebar();
  const sidebarContent = [
    {name: "New Chat", icon: MessageSquare},
    {name: "History", icon: History},
  ]

  return (
    <>
      <ShadcnSidebar className={isMobile ? "w-0" : "bg-gray-800 border-r border-gray-800 text-gray-400 w-64"}>
        <SidebarHeader className="p-4 ml-25">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-gray-300" />
            <h2 className="text-lg font-semibold text-gray-300">Strange AI</h2>
          </div>
        </SidebarHeader>

        <SidebarContent className="flex-grow">
          <SidebarMenu>
            {sidebarContent.map((item, index) => (
              <SidebarMenuItem key={index}>
                <SidebarMenuButton className="w-60 h-10 my-2 mx-auto hover:bg-gray-400 focus:bg-gray-300">
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="w-60 h-10 my-2 mx-auto hover:bg-gray-400 focus:bg-gray-300">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </ShadcnSidebar>
    </>
  );
};

export default Sidebar;
