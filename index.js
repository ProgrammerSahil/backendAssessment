import express from "express";
import cors from "cors";
//app config
const app = express();
const port = 4000;

//middlewares
app.use(express.json());
app.use(cors());


//app.use("/api/user", userRouter);
//app.use("/api/admin", adminRouter);

app.get("/", (req, res) => {
  res.send("server working");
});

app.listen(port, () => {
  console.log(`server is running on port http://localhost:${port}`);
});
