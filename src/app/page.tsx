import { redirect } from "next/navigation";

// Signed-out visitors are sent on to /login by src/proxy.ts before they reach /lists.
export default function Home() {
  redirect("/lists");
}
