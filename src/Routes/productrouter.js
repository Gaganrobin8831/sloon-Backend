import express from 'express'
import {OneProduct,GetAll,Register, UpdateProduct,delProduct,AddProduct} from '../Controller/productController.js'

const productrouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
// })
productrouter.post('/',Register)
productrouter.post('/add',AddProduct)
productrouter.get('/products',GetAll)
productrouter.get('/one/:id',OneProduct)
productrouter.put('/update/:id',UpdateProduct)
productrouter.delete('/del/:id',delProduct)




export default productrouter