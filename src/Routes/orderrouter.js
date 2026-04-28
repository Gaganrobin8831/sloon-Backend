import express from 'express'
import {OneOrder, GetAll,Register,UpdateOrder,delorder, GetUserOrders, CancelOrder } from '../Controller/orderController.js'
const orderrouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
// })
orderrouter.post('/',Register)
orderrouter.get('/orders',GetAll)
orderrouter.get('/one/:id',OneOrder)
orderrouter.get('/GetUserOrders/:id',GetUserOrders)
orderrouter.put('/update/:id',UpdateOrder)
orderrouter.delete('/del/:id',delorder)
orderrouter.put('/cancel/:id',CancelOrder)





export default orderrouter