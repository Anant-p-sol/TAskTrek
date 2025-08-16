const express = require('express');
const app = express();

const todoArr = [
    { id: 1,
      task: "Learn Node.js",
      completed: false,
      dueDate: "2023-10-01",
      priority: "High",
      description: "Complete the Node.js tutorial and build a simple app."
    },
    { id: 2,
      task: "Build a REST API",
      completed: false,
      dueDate: "2023-10-05",
      priority: "Medium",
      description: "Create a RESTful API using Express.js and MongoDB."
    },
    { id: 3,
      task: "Deploy the application",
      completed: false,
      dueDate: "2023-10-10",
      priority: "Low",
      description: "Deploy the Node.js application to Heroku or Vercel."
    }
]
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, TAskTrek project!");
});
app.get("/todos", (req, res) => {
  res.send(todoArr);
});
app.get("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  const todo = todoArr.find(t => t.id === todoId);
  
  if (todo) {
    res.send(todo);
  } else {
    res.status(404).send({ error: "Todo not found" });
  }
});

app.post("/todos", (req, res) => {
  const newTodo = {
    id: todoArr.length + 1,
    task: req.body.task,        
    completed: req.body.completed || false,
    dueDate: req.body.dueDate || null,
    priority: req.body.priority || "Medium",
    description: req.body.description || ""
    };
    todoArr.push(newTodo);
    res.status(201).send(newTodo);
});




const PORT = process.env.PORT || 3030;


app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
}); 
