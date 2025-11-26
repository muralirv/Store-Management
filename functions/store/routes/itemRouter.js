const express=require('express');
const itemRouter=express.Router();
const {insertItems, getItems,updateItems, deleteItems}=require('../controller/itemController.js');
const { authorizeRoles } = require('../middleware/authorizeRoles.js');

itemRouter.get('/get/items',authorizeRoles,getItems);

itemRouter.post('/insert/items',authorizeRoles,insertItems);

itemRouter.put('/update/items/:id',authorizeRoles,updateItems);

itemRouter.delete('/delete/items/:id',authorizeRoles,deleteItems);


module.exports=itemRouter;

