import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// We target a specific ID to avoid conflicts when embedded in Voneus CMS/WordPress
const rootElement = document.getElementById('voneus-broadband-app');

if (!rootElement) {
  throw new Error("Could not find root element 'voneus-broadband-app' to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);