
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import mongoose from 'mongoose';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';


const app = express();


// Middleware
app.use(cors())
app.use(express.json())


// Routes

app.get("/", (req, res)=>{ res.send("Api is working fine")})
app.use('/api/admin', adminRouter)
app.use('/api/blog/', blogRouter)



const PORT = process.env.PORT || 3000;


mongoose.connect(process.env.MONGODB_URI)
    .then(()=> console.log("Database Connected Successfully"))
    .catch((error) => console.log(`MongoDb Connection Error : ${error.message}`))




app.listen(PORT, ()=>{
    console.log(`The Server is running on http://localhost:${PORT}`)
})


export default app;

