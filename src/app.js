const express = require('express')
const authRoute = require('./routes/auth.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(express.json())

app.use('/api/auth', authRoute)

// Add a 404 handler
app.use((req, res, next) => {
  next(new (require('./utils/appError'))(
    `Route ${req.originalUrl} not found`,
    404
  ))
})

// Error middleware must be last 
app.use(errorMiddleware)
module.exports = app;
