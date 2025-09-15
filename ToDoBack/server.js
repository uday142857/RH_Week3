const express = require("express");
const cors = require("cors");
const app = express();

let todoList = [];

app.use(cors());
app.use(express.json());

app.post("/data", (req, res) => {
  const { list } = req.body;
  if (!list || list.trim() === "") {
    return;
  }

  const newTodo = { id: Date.now(), list };
  todoList.push(newTodo);

  res.json({
    status: true,
    data: todoList,
  });
  console.log("dataa", todoList);
}); //http://localhost:1003/data

app.get("/getdata", (req, res) => {
  res.json({
    status: true,
    data: todoList,
  });
});

app.put("/data/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todoList = todoList.map((data) => {
    return data.id === id ? { ...data, list: req.body.list } : data;
  });

  res.json({ status: true, data: todoList });
});

app.delete("/data/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todoList = todoList.filter((todo) => {
    return todo.id !== id;
  });

  res.json({ status: true, data: todoList });
});
app.listen(1003, () => {
  console.log("Started..");
});
