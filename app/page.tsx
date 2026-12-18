import { redirect } from "next/navigation";

/** La page d'accueil, c'est My First Page. */
export default function Home() {
  redirect("/my-first-page");
}
