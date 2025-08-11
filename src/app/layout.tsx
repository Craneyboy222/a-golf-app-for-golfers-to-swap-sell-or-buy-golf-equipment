import React from 'react';

const AppLayout: React.FC = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Golf Equipment Marketplace</title>
      </head>
      <body>
        <header>
          <nav>
            <a href="/">Home</a>
            <a href="/profile">Profile</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2025 Golf Equipment Marketplace</p>
        </footer>
      </body>
    </html>
  );
};

export default AppLayout;