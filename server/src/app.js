import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import authRoute from "./routes/authRoute.js";
import { rateLimit } from 'express-rate-limit'




const app = express();
app.use(helmet());
// app.use(cors.({
//     origin:process.env.CLIENT_URL
// }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health",(req,res)=>{
    res.json({statu:"ok"});
});

app.get("/",(req,res)=>{
    res.send("Hare Krishna, Hare Krishna, Krishna Krishna Hare Hare , Hare Rama Hare Rama , Rama Rama Hare Hare ");
})

app.use("/api/auth", authRoute);

export default app;