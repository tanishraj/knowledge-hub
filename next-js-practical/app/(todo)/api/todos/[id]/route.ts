import { activities, todos } from "@/app/(todo)/_lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  console.log("API Called");
  const { id } = await params;

  const todo = todos.find((item) => item.id === Number(id));

  if (!todo) {
    return Response.json({ error: "Todo not found" }, { status: 404 });
  }

  const body = await request.json();

  todo.completed = body.completed;

  activities.unshift(
    `${todo.completed ? "Completed" : "Reopened"}: ${todo.title}`,
  );

  return Response.json(todo);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const index = todos.findIndex((todo) => todo.id === Number(id));

  if (index === -1) {
    return Response.json({ error: "Todo not found" }, { status: 404 });
  }

  const [deletedTodo] = todos.splice(index, 1);

  activities.unshift(`Deleted: ${deletedTodo.title}`);

  return new Response(null, { status: 204 });
}
