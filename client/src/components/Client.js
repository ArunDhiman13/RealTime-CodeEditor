import React from 'react'
import Avatar from "react-avatar";
export default function Client(props) {
  return (
   <div className="d-flex align-items-center mb-1 ">
    <Avatar name={props.username.toString() }size={30} round="10px" className="mr-2"/>
    <span className="mx-1">{props.username.toString()}</span>
   </div>
  )
}
