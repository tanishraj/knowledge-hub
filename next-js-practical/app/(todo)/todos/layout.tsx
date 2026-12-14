import { ReactNode } from "react";
import { TodoProvider } from "./_components/todo-provider";

interface Props {
  children: ReactNode;
  activity: ReactNode;
  tasks: ReactNode;
}

export default function TodosLayout({ children, activity, tasks }: Props) {
  return (
    <TodoProvider>
      <div className="container mx-auto grid grid-cols-1 gap-6">
        <div>ss{children}ss</div>
        <p className="border-b my-2 border-gray-200" />
        <div>{tasks}</div>
        <p className="border-b my-2 border-gray-200" />
        <aside>{activity}</aside>
      </div>
    </TodoProvider>
  );
}
