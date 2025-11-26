const catalyst = require("zcatalyst-sdk-node");

class Datastore{
    constructor(req) {
        this.capp = catalyst.initialize(req);
        this.datastore = this.capp.datastore();
        this.zcql=this.capp.zcql();
    }
    async executeQuery(query) {
        let result = await this.zcql.executeZCQLQuery(query);
        //console.log(result);
        return result;
    }
}

module.exports=Datastore;