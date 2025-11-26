const catalyst = require("zcatalyst-sdk-node");

class orderItem{
    constructor(req) {
        this.capp = catalyst.initialize(req);
        this.datastore = this.capp.datastore();
        this.table=this.datastore.table(req.table);
        this.zcql=this.capp.zcql();
    }

    async getAllRows() {
        let query=`select * from order_item`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async insertRow(data) {
        const {order_id, item_id, Quantity, Sum}=data;
        const query=`insert into order_item(order_id, item_id, Quantity, Sum) values ('${order_id}','${item_id}','${Quantity}','${Sum}');`;
        //console.log(query);
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async insertMultipleRow(data){
        let insertPromise =await this.table.insertRows(data); 
        return insertPromise;
    }

    async updateRow(data) {
        const {order_id, item_id, Quantity, Sum,ROWID}=data;
        let query=`update order_item set order_id='${order_id}',item_id='${item_id}',Quantity='${Quantity}',Sum='${Sum}' where ROWID='${ROWID}'`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async deleteRow(id) {
        let query=`delete from order_item where ROWID=${id}`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }



}

module.exports=orderItem;