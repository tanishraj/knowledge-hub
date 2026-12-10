import { PropsWithChildren } from "react";
import Portal from "./portal";

function DrawerRoot({ children }: PropsWithChildren) {
  return (
    <Portal>
      <div className="flex flex-col min-h-screen fixed h-full right-0 top-0 bottom-0 w-100 z-5">
        {children}
      </div>
    </Portal>
  );
}

function Header({ children }: PropsWithChildren) {
  return <header className="flex sticky top-0">{children}</header>;
}

function Body({ children }: PropsWithChildren) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}

function Footer({ children }: PropsWithChildren) {
  return <footer className="flex sticy bottom-0">{children}</footer>;
}

const Drawer = Object.assign(DrawerRoot, {
  Header,
  Body,
  Footer,
});

export default Drawer;
