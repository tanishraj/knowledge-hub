import { activities, todos } from "../../_lib/db";

export function GET() {
  return Response.json(todos);
}

export async function POST(req: Request) {
  const body = await req.json();

  const todo = {
    id: Date.now(),
    title: body.title,
    completed: false,
  };

  todos.push(todo);
  activities.unshift(`Added: ${todo.title}`);

  return Response.json(todo, { status: 201 });
}
