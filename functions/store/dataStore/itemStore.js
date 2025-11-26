const catalyst = require("zcatalyst-sdk-node");

class itemStore{
    constructor(req) {
        this.capp = catalyst.initialize(req);
        this.datastore = this.capp.datastore();
        this.zcql=this.capp.zcql();
    }

    async getAllRows() {
        let query=`select * from items`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async insertRow(data) {
        const {Name,Description,Price}=data;
        const query=`insert into items(Name,Description,Price) values ('${Name}','${Description}','${Price}');`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async updateRow(data) {
        const {Description,Name,Price,ROWID}=data
        let query=`update items set Name='${Name}',Description='${Description}',Price='${Price}' where ROWID='${ROWID}'`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async deleteRow(id) {
        let query=`delete from items where ROWID=${id}`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }
}

module.exports=itemStore;