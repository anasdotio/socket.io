import { useEffect } from "react";
import socket from "./socket";

const App = () => {
  useEffect(() => {
    socket.on("welcome", (data) => {
      alert(`Received welcome message: ${data.message} (ID: ${data.id})`);
    });
  }, [socket]);

  return (
    <div>
      <h1>Welcome to the App</h1>
    </div>
  );
};

export default App;
