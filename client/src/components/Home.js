
import React, {useState} from "react";
import {toast} from "react-hot-toast";
import {v4 as uuid} from "uuid";
import { useNavigate } from "react-router-dom";

function Home() {
  const [roomId, setRoomId] = useState("");
  const [username, setUsername] = useState("");
  const navigate =useNavigate();

  const generateRoomId = (e) => {
     e.preventDefault();
     const id = uuid();
     setRoomId(id);
     toast.success("Room Id is ganarated")
  };
   
  const joinRoom = () =>{
    if(!roomId || !username){
      toast.error("Both the field is required");
      return;
    }
    //navigate
    navigate(`/editor/${roomId}`,{
      state: {username},
    });
    toast.success("Room is Created");
  };


  
  return (
    <div className="container-fluid  ">
      <div className="row justify-content-center align-items-center min-vh-100  ">
        <div className="col-6  col-md-6">
          <div className="card shadow-sm p-1 mb-1 bg-secondary rounded">
            <div className="card-body text-center bg-dark">
              <img
                className="img-fluid mx-auto d-block mt-1"
                src="/images/LetsColab.png"
                alt="LetsColab"
                style={{ maxWidth: "100px" }}
              />
              <h6 className="text-light mt-1">Enter In the Room </h6>

<div className="form-group">
  <input
    value ={roomId}
    onChange={(e) => setRoomId(e.target.value)}
    type="text"
    className="form-control mb-2"
    placeholder="Room Id"
    style={{maxHeight: "25px"}}
  />
</div>

<div className="form-group">
  <input
    value={username}
    onChange={(e) =>setUsername(e.target.value)}
    type="text"
    className="form-control mb-2"
    placeholder="Username"
     style={{maxHeight: "25px"}}
  />
  
</div>

<button onClick={joinRoom} className="btn btn-success btn-lg btn-block" style={{maxHeight: "35px"}}>
  <h6>JOIN</h6>
</button>
<p className="mt-1 mb-1 text-light">Don't have a room Id? {" "}<span className="text-success " style={{cursor: " pointer "}}   
       onClick={generateRoomId}>Create Room
  </span> </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;    