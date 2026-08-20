"use client";
import React, { useEffect } from 'react';
import { useState } from "react"
import addtodo, { fetchtodo } from './servereaction';
import { updateTodo } from './db';

export default function TodoForm({data}) {
  const [input,setInput] = useState("")
  // console.log(input);
  const [todos,setTodos] = useState([]);
  const [toggle, setToggle] = useState(false);
  const [obj, setObj] = useState({});

  // console.log('orops', data);

  // async function fetchdata(){
  //   const data = await fetchtodo();
  // } 
  // fetchdata();

  // console.log(data);

  return (
    <div>
      <input placeholder="Enter your todo" value={input} 
      onChange={(e)=>{
        setInput(e.target.value)
      }}/>
      <button onClick={()=>{
        if(toggle){
          console.log("calling updatetodo", obj);
          updateTodo(obj);
        }else{
          addtodo(input)
        }
      }}>{toggle ? 'Update todo' : 'Add Todo'}</button>
      <ul>{
        data.map((item)=>{
          return (
            <div key={item.id} className='container'>
            <li className='li' >{item.text}</li>
            <div>
            <button 
            style={{paddingRight: '10px'}}
            onClick={()=>{
              setInput(item.text);
              setToggle(true);
              setObj(item);
            }}
            >Edit</button>
            <button>Delete</button>
            </div>
            </div>
          )
        })
        }</ul>
    </div>
  )
}
