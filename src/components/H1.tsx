import type { ReactNode } from "react";

type Props = { children: ReactNode };

export default function H1({ children }: Props) {
  return <h1 className="mb-8 text-2xl not-prose">{children}</h1>;
}
