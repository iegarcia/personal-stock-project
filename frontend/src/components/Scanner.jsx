import { useEffect, useRef } from "react";

const Scanner = ({ onScan }) => {
  // Usar refs para mantener los valores entre renders
  const scanBufferRef = useRef("");
  const lastKeyTimeRef = useRef(0);
  const SCAN_TIMEOUT = 200;

  useEffect(() => {
    const handleKeyDown = (event) => {
      event.preventDefault();
      const currentTime = new Date().getTime();

      // Reset buffer si pasó mucho tiempo desde la última tecla
      if (currentTime - lastKeyTimeRef.current > SCAN_TIMEOUT) {
        scanBufferRef.current = "";
      }

      lastKeyTimeRef.current = currentTime;

      // Procesar entrada
      if (event.key === "Enter") {
        if (scanBufferRef.current) {
          onScan(scanBufferRef.current);
          scanBufferRef.current = "";
        }
      } else if (event.key.length === 1) {
        scanBufferRef.current += event.key;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onScan]);

  return null; // No renderiza nada, solo maneja la lógica del scanner
};

export default Scanner;
