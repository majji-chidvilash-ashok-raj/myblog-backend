import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from './Db.js';
import userRouter from './routes/userRoutes.js';
import blogRouter from './routes/blogRoutes.js';



dotenv.config();

const app = express();

const PORT = 4000;

app.get('/',(req,res)=>{
    res.send('API is running....')
})


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://myblog-chidvilashmajji.netlify.app"
    ],
    credentials: true,
  })
);


app.use(express.json());
app.use('/api/users',userRouter)
app.use('/api/blogs',blogRouter)


connectDB();

app.listen(PORT,()=>{
    console.log("server running")
})