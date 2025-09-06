const { loadUsers, loadStudents } = require("../../function");
const fs = require("fs");
const users = [];
const students = [];

loadUsers(users, "./data/users.json");
loadStudents(students, "./data/students.json");
const index = (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (!username || !password) {
    return res.render("index", { message: "Username and Password required" });
  }

  const getUser = users.find((user) => user.username === username);
  if (!getUser) {
    return res.render("login", { message: ' "username not found"' });
  }

  if (getUser.password === password) {
    const tokenData = JSON.stringify({
      id: getUser.id,
      username: getUser.username,
      email: getUser.email,
      role: getUser.role,
    });
    fs.writeFileSync("./data/token.json", tokenData, "utf8");

    return res.render("index", {
      id: getUser.id,
      username: getUser.username,
      fullname: getUser.fullname,
      email: getUser.email,
      role: getUser.role,
    });
    res.render("index", { user: req.session.user });
  } else {
    return res.render("login", { message: "password is incorrect" });
  }
};

module.exports = { index };
