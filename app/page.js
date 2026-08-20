import { fatchtodo } from "./db";
import TodoForm from "./TodoForm";

export default function page() {
  const data = fatchtodo();
  console.log(data, 'page.js data');
  return (
    <div>
      <TodoForm data={data} />
    </div>
  )
}

/// server action it isw a special js function that only runs on our server .