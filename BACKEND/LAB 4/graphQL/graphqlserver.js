import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

// 1. Schema: what the client can ask for
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User
  }
`);

// 2. Data: stored in memory, so it resets on restart
const users = [
  { id: "1", name: "Anant", role: "Admin" },
  { id: "2", name: "Rohit", role: "User" },
];

// 3. Resolvers: how each request gets its answer
const resolver = {
  users: () => users,
  user: ({ id }) => users.find((u) => u.id === id),
  addUser: ({ name, role }) => {
    const newUser = { id: String(users.length + 1), name, role };
    users.push(newUser);
    return newUser;
  },
};

// 4. Route: connects the schema and resolvers to /graphql
app.all("/graphql", createHandler({ schema, rootValue: resolver }));

// 5. Start the server and report port errors
app.listen(8001, (error) => {
  if (error) throw error;
  console.log("Server running at http://localhost:8001/graphql");
});