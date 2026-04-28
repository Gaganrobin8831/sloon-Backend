import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import userRouter from './src/Routes/userRouter.js'
import servicerouter from './src/Routes/servicerouter.js'
import feedbackrouter from './src/Routes/feedbackrouter.js'
import paymentrouter from './src/Routes/paymentrouter.js'
import orderrouter from './src/Routes/orderrouter.js'
import productrouter from './src/Routes/productrouter.js'


import { ConnectDB } from './src/DB/database.js'
import cors from'cors'

const app = express()
app.use(cors())

app.use(express.json())




// app.get('/', (req, res) => {
//   res.send('Hello World')
// })

app.use("/user",userRouter)
app.use("/service",servicerouter)
app.use("/feedback",feedbackrouter)
app.use("/payment",paymentrouter)
app.use("/order",orderrouter)
app.use("/product",productrouter)








ConnectDB()

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})