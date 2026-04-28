import express from 'express'
import {delUser,Login,OneUser,GetAll,Register,UpdateUser } from '../Controller/userController.js'


const userRouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
// })
userRouter.post('/',Register)


userRouter.post('/login',Login)
userRouter.get('/Users',GetAll)
userRouter.get('/one/:id',OneUser)
userRouter.put('/update/:id',UpdateUser)
userRouter.delete('/del/:id',delUser)




export default userRouter