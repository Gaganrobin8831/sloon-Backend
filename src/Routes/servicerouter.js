import express from 'express'
import {OneService,GetAll,Register, UpdateService,delservice, ServiceAdd} from '../Controller/serviceController.js'
const servicerouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
// })
servicerouter.post('/',Register)
servicerouter.post('/add',ServiceAdd)

servicerouter.get('/Services',GetAll)
servicerouter.get('/one/:id',OneService)
servicerouter.put('/update/:id',UpdateService)
servicerouter.delete('/del/:id',delservice)




export default servicerouter