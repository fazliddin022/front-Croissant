import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./App";
import { CountryProvider } from "./context/CountryContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ChakraProvider>
      <CountryProvider>
        <App />
      </CountryProvider>
    </ChakraProvider>
  </React.StrictMode>
);
