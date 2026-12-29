import { BlankPage } from "../site-shell";

export const metadata = {
  title: "Products | Delesoft Technologies",
  robots: { index: false },
};

export default function Products() {
  return <BlankPage current="/products" />;
}
