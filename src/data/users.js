// Demo-only local accounts. No real secrets — passwords are checked
// against a plain string purely to simulate a login flow.
export const demoUsers = [
  {
    id: 'u1',
    role: 'customer',
    fullName: 'Layla Haddad',
    email: 'customer@demo.test',
    password: 'customer123',
    phone: '+962 79 000 1122',
  },
  {
    id: 'u2',
    role: 'admin',
    fullName: 'Omar Nassar',
    email: 'admin@demo.test',
    password: 'admin123',
    phone: '+962 79 555 8899',
  },
];

export function findUserByCredentials(email, password) {
  return demoUsers.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  );
}

export function findUserByEmail(email) {
  return demoUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}
