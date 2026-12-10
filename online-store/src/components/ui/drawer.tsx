import { PropsWithChildren } from "react";

function DrawerRoot({ children }: PropsWithChildren) {
  return <div>{children}</div>;
}

function Header({ children }: PropsWithChildren) {
  return <header>{children}</header>;
}

function Body({ children }: PropsWithChildren) {
  return <div>{children}</div>;
}

function Footer({ children }: PropsWithChildren) {
  return <footer>{children}</footer>;
}

const Drawer = Object.assign(DrawerRoot, {
  Header,
  Body,
  Footer,
});

export default Drawer;
