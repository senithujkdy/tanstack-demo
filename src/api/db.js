// Simple in-memory DB used by the simulated APIs
export let usersDB = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

export let postsDB = Array.from({ length: 42 }).map((_, i) => ({
  id: i + 1,
  title: `Post #${i + 1}`,
  body: `Content for post ${i + 1}`,
}));
