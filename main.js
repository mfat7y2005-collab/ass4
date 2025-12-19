const express = require("express");
const fs = require("fs");
const path = require("path");
const filePath = path.resolve(__dirname, "users.json");
const app = express();
app.use(express.json());




//-------------------------------------
//-------------------1-----------------
//-------------------------------------
app.post("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const newUser = req.body;

  const exists = users.some(u => u.email === newUser.email);
  if (exists) return res.json({ message: "Email already exists." });

  newUser.id = users.length + 1;
  users.push(newUser);

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  res.json({ message: "User added successfully." });
});


//-------------------------------------
// -------------------2-----------------
//-------------------------------------
app.patch("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);
  if (!user) return res.json({ message: "User ID not found." });

  if (req.body.name) user.name = req.body.name;
  if (req.body.age) user.age = req.body.age;
  if (req.body.email) user.email = req.body.email;

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  res.json({ message: "User updated successfully." });
});


//-------------------------------------
// -------------------3-----------------
//-------------------------------------
app.delete("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const id = Number(req.params.id);

  const exists = users.some(u => u.id === id);
  if (!exists) return res.json({ message: "User ID not found." });

  users = users.filter(u => u.id !== id);
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  res.json({ message: "User deleted successfully." });
});


//-------------------------------------
// -------------------4-----------------
//-------------------------------------
app.get("/user/getByName", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const user = users.find(u => u.name == req.query.name);
  if (!user) return res.json({ message: "User name not found." });

  res.json(user);
});


//-------------------------------------
// -------------------5-----------------
//-------------------------------------
app.get("/user", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  res.json(users);
});


//-------------------------------------
// ------------------6-----------------
//-------------------------------------
app.get("/user/filter", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const minAge = Number(req.query.minAge);

  const filtered = users.filter(u => u.age >= minAge);
  if (filtered.length === 0)
    return res.json({ message: "no user found" });

  res.json(filtered);
});


//-------------------------------------
// -------------------7-----------------
//-------------------------------------
app.get("/user/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);
  if (!user) return res.json({ message: "User not found." });

  res.json(user);
});



app.listen(3000, () =>
  console.log("server running on port 3000")
);








