import orderStore from "../dataStore/orderStore.js"
import orderItem from "../dataStore/orderItem.js"
import Datastore from "../dataStore/dataStore.js";



export const getOrder = (req,res) => {
    const order=new orderStore(req);
    const result=order.getAllRows();
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}


export const insertOrder = (req,res) => {
    const {Total,Status}=req.body;
    const order=new orderStore(req);
    const result=order.insertRow({Total:Total,Status:Status});
    result.then((data)=>{
        res.status(201).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}

export const updateOrder = (req,res) => {
    const {id}=req.params;
    const {Total,Status}=req.body;
    const order=new orderStore(req);
    const result=order.updateRow({Total:Total,Status:Status,ROWID:id});
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}

export const updateStatusOrder = (req,res) => {
    const {id}=req.params;
    const {Status}=req.body;
    const query=`
            SELECT 
            orders.ROWID,
            items.name,
            order_item.Quantity,
            order_item.Sum,
            orders.Total,
            orders.Status
        FROM orders
        JOIN order_item 
            ON orders.ROWID = order_item.order_id
        JOIN items 
            ON order_item.item_id = items.ROWID
        where orders.ROWID=${id}
        order by orders.ROWID desc   
    `
    const ans=new Datastore(req);
    const order=new orderStore(req);
    const result=order.updateStatusRow({Status:Status,ROWID:id});
    result.then((data)=>{
        var itemsString;
        if(Status==='Delivered')
        {
            ans.executeQuery(query).then((data)=>{
            itemsString= data.map(item => {
                return `${item.items.Name} | Qty: ${item.order_item.Quantity} | Sum: ${item.order_item.Sum}`;
            }).join("\n");
            order.sendMail(data[0].orders,itemsString).then(pdf=>console.log("mail sended successfully")).catch(err=>console.log(err))
            }).catch(err=>console.log(err));
        }
        return res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}


export const deleteOrder = (req,res) => {
    const {id}=req.params;
    const order=new orderStore(req);
    const result=order.deleteRow(id);
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}


export const insertOrderAndOrderItem = async (req, res) => {
    try {
      const { Total, item } = req.body;
      if (!item || item.length === 0) {
        return res.status(400).json({ error: "No items found" });
      }
      console.log(item)
      const order = new orderStore(req);
      let result = await order.insertRow({ Total: Total});
      const orderId = result[0].orders.ROWID;   
      console.log(orderId)
      req.table='order_item'
      const oItem = new orderItem(req);
      const data = item.map(it => ({
        order_id: orderId,
        item_id: it.itemId,
        Quantity: it.qty,
        Sum: it.sum,
      }));
      console.log(data);
      
      const dbResult = await oItem.insertMultipleRow(data);
        return res.status(201).json({
            orderId: orderId,
            inserted: dbResult
        });
      
    } catch (err) {
      res.status(500).json({hii:"history", error: err.message });
    }
};


export const getAllOrders = (req,res) => {
    const query=`
            SELECT 
            orders.ROWID,
            items.name,
            order_item.Quantity,
            order_item.Sum,
            orders.Total,
            orders.Status
        FROM orders
        JOIN order_item 
            ON orders.ROWID = order_item.order_id
        JOIN items 
            ON order_item.item_id = items.ROWID
        order by orders.ROWID desc;
    `
    const db=new Datastore(req);
    const result=db.executeQuery(query);
    result.then((data)=>{
        return res.status(200).json(data);
    }).catch(err=>{
        return res.status(400).json({error:err});
    })
}


export const totallOrderAndStatusTotal = async (req,res) => {
    try{
        const {from,to}=req.query;
        if(!from)
            return res.status(404).json({msg:"From Date Data Not Found"});
        if(!to)
            return res.status(404).json({msg:"To Data Not Found"});
        if (new Date(to) < new Date(from)) {
            return res.status(400).json({ msg: "To Date cannot be earlier than From Date" });
        }
        
        let statusQuery = `
                select COUNT(ROWID),Status
                from orders
                where MODIFIEDTIME between '${from}' and '${to}'
                group by orders.Status
                order by COUNT(ROWID) desc;
            `;
        let orderTotalAndCountQuery=`
            select COUNT(ROWID),SUM(Total)
            from orders
            where MODIFIEDTIME between '${from}' and '${to}'
        `;
        let top5Items=`
                    SELECT 
                    items.name,
                    SUM(order_item.Quantity)
                FROM order_item 
                JOIN items 
                    ON order_item.item_id = items.ROWID
                GROUP BY items.name
                ORDER BY SUM(order_item.Quantity) DESC 

        `
        const db=new Datastore(req);
        let orderStatus=await db.executeQuery(statusQuery);
        let order=await db.executeQuery(orderTotalAndCountQuery);
        let items=await db.executeQuery(top5Items)
        const top5 = items.slice(0, 5);
        res.status(200).json({status:orderStatus,order:order,top5Items:top5});
    }
    catch(err){
        res.status(400).json({Error:err});
    }
}



