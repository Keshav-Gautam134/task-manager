const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {

  const newTask = {
    id: Date.now(),
    text: req.body.text,
  };

  tasks.push(newTask);

  res.json({
    success: true,
    tasks,
  });

});

app.put("/tasks/:id", (req, res) => {

  const taskId = Number(req.params.id);

  const updatedText = req.body.text;

  tasks = tasks.map(task => {

    if(task.id === taskId){
      return {
        ...task,
        text: updatedText,
      };
    }

    return task;

  });

  res.json({
    success: true,
    tasks,
  });

});

app.delete("/tasks/:id", (req, res) => {

  const taskId = Number(req.params.id);

  tasks = tasks.filter(task => task.id !== taskId);

  res.json({
    success: true,
    tasks,
  });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});