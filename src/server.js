import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  const serverResponse = {
    success: true,
    message: "Server is up and running",
  };
  console.log(JSON.stringify(serverResponse));
  console.log(`Server Listening on ${port}`);
});
