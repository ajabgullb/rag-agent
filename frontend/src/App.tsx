import { Interface } from "./components/index";
import { SidebarProvider } from "@/components/ui/sidebar";

const App = () => {
  return (
    <>
      <SidebarProvider>
        <div className="w-full min-h-screen">
          <Interface />
        </div>
      </SidebarProvider>
    </>
  );
};

export default App;
