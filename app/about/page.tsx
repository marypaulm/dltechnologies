import { BlankPage } from "../site-shell";

export const metadata = {
  title: "About | Delesoft Technologies",
  robots: { index: false },
};

export default function About() {
  return <BlankPage current="/about" />;
}
