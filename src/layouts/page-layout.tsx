import type { ReactNode } from "react";
import { Header } from "./header";

type PageLayoutProps = {
  children: ReactNode;
};

const PageLayout = ({ children }: PageLayoutProps) => (
  <main className="mx-auto flex h-dvh flex-col bg-background-primary">
    <div className="flex w-full flex-1 flex-col pb-12">
      <div className="mx-auto flex h-full w-full max-w-[1248px] flex-1 flex-col flex-nowrap px-4">
        <Header />
        {children}
      </div>
    </div>
  </main>
);

export default PageLayout;
