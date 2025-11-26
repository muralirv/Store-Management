const express=require('express');
const orderRouter=express.Router();
const {getOrder, insertOrder, updateOrder, deleteOrder, insertOrderAndOrderItem, getAllOrders, updateStatusOrder, totallOrderAndStatusTotal}=require('../controller/orderController');
const { authorizeRoles } = require('../middleware/authorizeRoles');

orderRouter.get('/get/order',getOrder);

orderRouter.post('/insert/order',insertOrder);

orderRouter.put('/update/order/:id',updateOrder);

orderRouter.put('/update/order/status/:id',updateStatusOrder);


orderRouter.delete('/delete/order/:id',authorizeRoles,deleteOrder);

orderRouter.post('/create/order',authorizeRoles,insertOrderAndOrderItem)


orderRouter.get('/get/all/orders',getAllOrders);

// TOTAL ORDER, AMOUNT, STATUS
orderRouter.get('/summary',authorizeRoles,totallOrderAndStatusTotal)


module.exports=orderRouter;

