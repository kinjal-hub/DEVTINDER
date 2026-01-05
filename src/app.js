const express = require("express");
const  connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require('cors');
const http = require("http");
const app = express();
app.use(express.json());
app.use(cookieParser());



app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const  authRouter = require("./routes/auth");
const  profileRouter = require("./routes/profile");
const  requestRoute = require("./routes/request");
const  userRouter = require("./routes/user");


app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRoute);
app.use('/', userRouter);



connectDB()
 .then(() => {
    console.log("Databse  connection  established....");
    app.listen(7777, () => {
    console.log("Server  started  sucessfully  on port  7777")
});
})
.catch(() => {
    console.error("Database  cannot  be  connected!!");
});


