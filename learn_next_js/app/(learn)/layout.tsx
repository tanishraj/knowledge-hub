import { Sidebar8 } from "@/components/sidebar8";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-col flex-1">
      <section className="flex">
        <Sidebar8>{children}</Sidebar8>
      </section>
    </div>
  );
}
