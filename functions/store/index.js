const express=require('express');
const app=express();
const itemRouter=require('./routes/itemRouter.js');
const orderRouter = require('./routes/orderRouter.js');
const { userValidation } = require('./middleware/UserValidation.js');

app.use(express.json());
app.use(userValidation,itemRouter,orderRouter);

module.exports=app;
