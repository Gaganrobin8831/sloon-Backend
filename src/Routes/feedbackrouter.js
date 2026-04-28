import express from 'express'
import {OneFeedback,GetAll, Register,UpdateFeedback,delfeedback } from '../Controller/feedbackController.js'
const feedbackrouter = express.Router()


// userRouter.get('/', (req, res) => {
//   res.send('Hello World From Router')
// })
feedbackrouter.post('/',Register)
feedbackrouter.get('/feedbacks',GetAll)
feedbackrouter.get('/one/:id',OneFeedback)
feedbackrouter.put('/update/:id',UpdateFeedback)
feedbackrouter.delete('/del/:id',delfeedback)





export default feedbackrouter