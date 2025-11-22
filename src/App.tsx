import 'primeicons/primeicons.css';
import { useState } from "react";
import Navbar from "./component/navbar";
import SidebarMenu from "./component/sidebar";
import BookSlider from './component/pagecover';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-primary)] text-[var(--color-accent)] relative overflow-hidden">
      {/* Navbar */}
      <Navbar
        sidebarOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Sidebar */}
      <SidebarMenu isOpen={sidebarOpen} />

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      <BookSlider />

    </div>
  );
}

export default App;
