import { Navbar33 } from "@/components/navbar33";
import { Footer65 } from "@/components/footer65";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-col flex-1 w-full mx-auto max-w-screen-xl">
      <Navbar33 />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer65 />
    </div>
  );
}
