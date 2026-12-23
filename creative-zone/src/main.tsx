import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router';
import '@fontsource-variable/playfair';
import '@fontsource-variable/playfair/wght-italic.css';
import '@fontsource-variable/manrope';
import './styles/global.css';
import App from './App';
createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>);
