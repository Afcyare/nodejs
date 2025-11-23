const express = require("express");
const app = express();
const PORT = 3000;

//middleware for parsing POST data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//connect routes
const userRoutes = require("./routes/userRouter");
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
