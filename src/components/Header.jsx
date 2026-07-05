import React from "react";

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-primary to-secondary shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg shadow-md text-2xl">📋</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Task Board
              </h1>
              <p className="text-indigo-100 text-sm mt-1">
                Drag tasks, or use the dropdown on each card to move them
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-sm font-medium">
              Saved automatically
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
