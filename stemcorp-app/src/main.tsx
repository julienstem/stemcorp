import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./i18n.ts";
import "./index.css";
import { AudioPlayerProvider } from "./Context/AudioPlayer/AudioPlayerContext.tsx";
import { MusicProvider } from "./Context/MusicContext/MusicContext.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MusicProvider>
        <AudioPlayerProvider>
          <App />
        </AudioPlayerProvider>
      </MusicProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
