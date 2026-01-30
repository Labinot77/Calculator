import React, { ReactNode } from "react";

const layout = async ({ children }: { children: ReactNode }) => {
  return (
    <main>

      <div className="mx-auto py-2 max-w-8xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl">
        <div className="w-full overflow-hidden">{children}</div>
      </div>
    </main>
  );
};

export default layout;