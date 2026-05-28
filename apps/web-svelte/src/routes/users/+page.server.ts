import type { PageServerLoad } from "./$types";

type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

export const load: PageServerLoad = async ({ fetch }) => {
  const apiUrl = process.env.API_URL ?? "http://localhost:3000";
  const res = await fetch(`${apiUrl}/users`);
  if (!res.ok) throw new Error(`api error: ${res.status}`);
  const users: User[] = await res.json();
  return { users };
};
