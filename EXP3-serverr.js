const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        course: String
    }
`);

// Student Data
const studentData = {
    id: 1,
    name: "Rahul",
    course: "B.Tech"
};

// Define Root Resolver
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    student: () => {
        return studentData;
    }
};

// GraphQL API
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});