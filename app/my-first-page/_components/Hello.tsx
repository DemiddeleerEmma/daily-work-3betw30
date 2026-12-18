import { getCurrentUser } from "@/app/lib/session";

/** Le tout premier composant du cours… version améliorée : il connaît ton nom ! */
export async function Hello() {
  const user = await getCurrentUser();
  return (
    <p className="text-2xl text-gray-200">
      {user ? (
        <>
          Bonjour <span className="font-bold text-emerald-400">{user}</span>,
          content de te revoir ! 👋
        </>
      ) : (
        <>
          Bonjour, visiteur mystère 🕵️ Connecte-toi pour que je te reconnaisse.
        </>
      )}
    </p>
  );
}
