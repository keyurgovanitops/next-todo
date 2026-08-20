let arr = [];

export default function createtodo(input){
    arr.push(input)
    console.log(arr)
}

export function updatetodo(obj){
    arr = arr.map((item)=>{
        if(obj.id == item.id){
            return {
                ...obj
            }
        }else {
            return item;
        }
    })
}

export function fatchtodo(){
    return arr;
}

export function deleteTodo(id){
    arr = arr.filter((item)=>item.id!=id);
}

