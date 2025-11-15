import express from "express";
import serverless from "serverless-http";

const app = express();
app.use(express.json());

let data = [
  { name: "User1", surname: "John" },
  { name: "User2", surname: "Doe" }
];


app.get("/getAllUsers", (req, res) => {
  res.json(data);
});

app.post("/addNewUser", (req, res) => {
  data.push(req.body);
  res.send("successfully added");
});

export const handler = serverless(app);

