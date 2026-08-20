"use client";
import React, { useEffect } from 'react';
import { useState } from "react"
import addtodo, { deleteAction, fetchtodo, updateTodo } from './servereaction';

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
          const updatedobj = {
            ...obj,
            text: input
          }
          console.log('sending obj', updatedobj);
          updateTodo(updatedobj);
          setToggle(false);
        }else{
          addtodo(input)
        }
        setInput('');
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
            <button onClick={()=>{
              deleteAction(item.id);
            }}>Delete</button>
            </div>
            </div>
          )
        })
        }</ul>
    </div>
  )
}
