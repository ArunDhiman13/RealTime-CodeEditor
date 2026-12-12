import {io} from "socket.io-client";

export const initSocket = async ()=>{
    const options = {
        forceNew: true,
        reconnectionAttempt: "infinity",
        timeout: 10000,
        transports: ["websocket"],
         
    };
    const URL =
    process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

  const socket = io(URL, options); // ✅ fixed

  return socket;
}; 