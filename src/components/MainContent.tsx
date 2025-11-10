import React from 'react';

interface MainContentProps {
  toggleTheme: () => void;
  theme: string;
}

const MainContent: React.FC<MainContentProps> = ({ toggleTheme, theme }) => {
  return (
    <div className="main-content">
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <h1>Welcome to your Spotify Clone</h1>
      <p>Select a song to play.</p>
    </div>
  );
};

export default MainContent;
