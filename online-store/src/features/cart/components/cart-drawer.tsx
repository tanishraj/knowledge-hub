import Drawer from "@/components/ui/drawer";

export default function CartDrawer() {
  return (
    <Drawer>
      <Drawer.Header>Your cart</Drawer.Header>
      <Drawer.Body>Cart items go here</Drawer.Body>
      <Drawer.Footer>Subtotal and actions</Drawer.Footer>
    </Drawer>
  );
}
