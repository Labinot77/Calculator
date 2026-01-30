import React, { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const layout = async ({ children }: { children: ReactNode }) => {
  return (
       <main className="max-w-6xl mx-auto">
                    
          <Navbar />

          <div className="flex gap-8 mt-2">
            <div className="flex-1 min-h-[500vh] bg-amber-900">
              {children}
            </div>

              <Sidebar />

          </div>
        </main>
  );
};

export default layout;