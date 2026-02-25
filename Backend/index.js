import {app} from './app.js'
import dotenv from 'dotenv'
import {dbConnect} from './config/dbConnect.js'

dotenv.config({
    path: './.env'
})

dbConnect()
.then(() => {
    app.listen(process.env.PORT || 4000, () => {
        console.log(`Server running at PORT : ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log('MongoDb Connection Failed', err)
})