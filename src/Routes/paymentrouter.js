import express from 'express'
import { OnePayment,GetAll,Register,UpdatePayment,delpayment } from '../Controller/paymentController.js'
const paymentrouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
//})
paymentrouter.post('/',Register)
paymentrouter.get('/payments',GetAll)
paymentrouter.get('/one/:id',OnePayment)
paymentrouter.put('/update/:id',UpdatePayment)
paymentrouter.delete('/del/:id',delpayment)





export default paymentrouter