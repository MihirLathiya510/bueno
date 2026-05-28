type User = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
};

async function fetchUsers(): Promise<User[]> {
  const apiUrl = process.env.API_URL ?? "http://localhost:3000";
  const res = await fetch(`${apiUrl}/users`, { cache: "no-store" });
  if (!res.ok) throw new Error(`api error: ${res.status}`);
  return res.json();
}

export default async function UsersPage() {
  const users = await fetchUsers();
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>users</h1>
      {users.length === 0 ? (
        <p>no users yet</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              {u.name} ({u.email})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
