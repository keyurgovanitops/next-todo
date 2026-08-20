"use server";

import { revalidatePath } from "next/cache";
import createtodo from "./db";
import fatchtodo from "./db";

let id = 0;

export default async function addtodo(input){
    console.log("server action code")
    console.log(input)
    const obj = {
        id: ++id,
        text: input 
    }
    createtodo(obj)
    revalidatePath('/');
}

export async function updateTodo(input){
    // console.log("server action code")
    console.log(input)
}

// export async function fetchtodo(){
//     const data = fatchtodo();
//     return data;
// }