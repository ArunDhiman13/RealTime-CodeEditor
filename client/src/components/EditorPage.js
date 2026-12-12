
import React, {useEffect, useState,useRef} from "react";
import Client from "./Client";
import Editor from "./Editor";
import { toast } from "react-hot-toast";

import {initSocket} from "../socket";
import  ACTIONS from "../Actions";
import {useNavigate,useLocation,useParams,Navigate} from "react-router-dom";
import axios from "axios";

// List of supported languages
const LANGUAGES = [
  "python3",
  "java",
  "cpp",
  "nodejs",
  "c",
  "ruby",
  "go",
  "scala",
  "bash",
  "sql",
  "pascal",
  "csharp",
  "php",
  "swift",
  "rust",
  "r",
];

export default function EditorPage() {
const [clients, setClients] = useState([]);
  const [output, setOutput] = useState("");
  const [isCompileWindowOpen, setIsCompileWindowOpen] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("python3");
  const codeRef = useRef(null);

  const socketRef =useRef(null); 
  const location = useLocation();
  const { roomId } = useParams();
  const navigate = useNavigate();

     useEffect(()=>{
      const init =async ()=>{
        socketRef.current = await initSocket();

        
         
        const handleErrors =(err)=>{
          console.log("Error",err);
          toast.error("socket connection failed, Try again later");
          navigate("/");
        };
        socketRef.current.on("connect_error", (err) => handleErrors(err));
      socketRef.current.on("connect_failed", (err) => handleErrors(err));

        socketRef.current.emit(ACTIONS.JOIN, {
        roomId,
        username: location.state?.username,
      });

      socketRef.current.on(
        ACTIONS.JOINED,
        ({ clients, username, socketId }) => {
          if (username !== location.state?.username) {
            toast.success(`${username} joined the room.`);
          }
          setClients(clients);
          socketRef.current.emit(ACTIONS.SYNC_CODE, {
            code: codeRef.current,
            socketId,
          });
        }
      );

      socketRef.current.on(ACTIONS.DISCONNECTED, ({ socketId, username }) => {
        toast.success(`${username} left the room`);
        setClients((prev) => {
          return prev.filter((client) => client.socketId !== socketId);
        });
      });
    };
    init();

    return () => {
      socketRef.current && socketRef.current.disconnect();
      socketRef.current.off(ACTIONS.JOINED);
      socketRef.current.off(ACTIONS.DISCONNECTED);
    };
  }, []);

  if (!location.state) {
    return <Navigate to="/" />;
  }

  const copyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      toast.success(`Room ID is copied`);
    } catch (error) {
      console.log(error);
      toast.error("Unable to copy the room ID");
    }
  };

  const leaveRoom = async () => {
    navigate("/");
  };

  const runCode = async () => {
    setIsCompiling(true);
    try {
      const response = await axios.post("http://localhost:5000/compile", {
        code: codeRef.current,
        language: selectedLanguage,
      });
      console.log("Backend response:", response.data);
      setOutput(response.data.output || JSON.stringify(response.data));
    } catch (error) {
      console.error("Error compiling code:", error);
      setOutput(error.response?.data?.error || "An error occurred");
    } finally {
      setIsCompiling(false);
    }
  };

  const toggleCompileWindow = () => {
    setIsCompileWindowOpen(!isCompileWindowOpen);
  };

        
  return (
    <div className="container-fluid vh-100 overflow-hidden">
      <div className="row h-100 flex-nowwrap">
        {/* client panel */}
        <div
          className="col-2 bg-dark text-light d-flex flex-column h-100 "
          style={{ height:"100vh",
            position:"fixed",
            left:0,
            left: 0,
            top: 0,
            overflow: "hidden",
            boxShadow: "4px 6px 10px rgba(0,0,0,6)" ,
            position: "relative",
            zIndex: 2
          }}
        >
          <img src="/images/LetsColab.png" alt="LetsColab"
          className="img-fluid mx-auto mt-2"
          style={{maxWidth: "80px"}}/>
          <hr className=" mt-2"style={{marginTop:"1rem"}} />
          
          {/* client List Container */}
          <div className="d-flex flex-column overflow-auto mt-0">
           {clients.map((client)=>(
            <Client key={client.socketId} username={client.username}/>
           ))}
           </div>
           
            {/* Buttons */}
            <div className="mt-auto">
              <hr className="mb-2" />
              <button className="btn btn-success px-0  w-100" onClick ={copyRoomId} >
                Copy Room Id
              </button>

              <button className="btn btn-danger mt-1 mb-2 px-0  btn-block w-100"onClick={leaveRoom}
              > Leave Room</button>
            </div>
          </div>
        

          {/*Editor panel */}
        <div className="col-10  text-light d-flex flex-column h-100" style={{ 
          backgroundColor: "#2f3134" ,
          position: "relative",
      zIndex: 1
        }} >
        
         <div className="bg-dark p-2 d-flex justify-content-end">
            <select
              className="form-select w-auto"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
             </div>

          <Editor
          socketRef={socketRef}
            roomId={roomId}
            onCodeChange={(code) => {
              codeRef.current = code;
            }}
          />
        </div>

      </div>

    {/* Compiler toggle button */}
      <button
        className="btn btn-primary position-fixed bottom-0 end-0  me-4 m-2 "
        onClick={toggleCompileWindow}
        style={{ zIndex: 1050 }}
      >
        {isCompileWindowOpen ? "Close Compiler" : "Open Compiler"}
      </button>

      {/* Compiler section */}
    <div
        className={`bg-dark text-light p-3 ${
          isCompileWindowOpen ? "d-block" : "d-none"
        }`}
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: isCompileWindowOpen ? "30vh" : "0",
          transition: "height 0.3s ease-in-out",
          overflowY: "auto",
          zIndex: 1040,
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0">Compiler Output ({selectedLanguage})</h5>
          <div>
            <button
              className="btn btn-success me-2"
              onClick={runCode}
              disabled={isCompiling}
            >
              {isCompiling ? "Compiling..." : "Run Code"}
            </button>
            <button className="btn btn-secondary" onClick={toggleCompileWindow}>
              Close
            </button>
          </div>
        </div>
        <pre className="bg-secondary p-3 rounded">
          {output || "Output will appear here after compilation"}
        </pre>
      </div>

    </div>
  );
}

