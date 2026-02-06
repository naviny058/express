const app = require('./app')
require('dotenv').config()
const connectDB = require('./config/db')

const PORT = process.env.PORT || 8000

connectDB()

app.listen(PORT, () => console.log(`server is listening ${PORT}`))