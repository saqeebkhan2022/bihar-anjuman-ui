export const demoUser = {
  id: 1,
  name: "Super Admin",
  email: "admin@example.com",
  role: "ADMIN",
  active: true,
  permissions: [
    { module: "Users", permission: "CREATE" },
    { module: "Users", permission: "READ" },
    { module: "Events", permission: "UPDATE" },
    { module: "Events", permission: "DELETE" },
  ],
};
