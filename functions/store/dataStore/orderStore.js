const catalyst = require("zcatalyst-sdk-node");
const fs=require('fs');
const PDFDocument = require('pdfkit');

class orderStore{
    constructor(req) {
        this.capp = catalyst.initialize(req);
        this.datastore = this.capp.datastore();
        this.email=this.capp.email();
        this.zcql=this.capp.zcql();
    }

    async getAllRows() {
        let query=`select * from orders`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async insertRow(data) {
        const {Total}=data;
        const query=`insert into orders(Total) values ('${Total}');`;
        let result = await this.zcql.executeZCQLQuery(query);
        console.log(result)
        return result;
    }

    async updateRow(data) {
        const {Total,Status,ROWID}=data
        let query=`update orders set Total='${Total}',Status='${Status}' where ROWID='${ROWID}'`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async updateStatusRow(data) {
        const {Status,ROWID}=data
        let query=`update orders set Status='${Status}' where ROWID='${ROWID}'`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async deleteRow(id) {
        let query=`delete from orders where ROWID=${id}`;
        let result = await this.zcql.executeZCQLQuery(query);
        return result;
    }

    async sendMail(data,itemsString) {

        if (!fs.existsSync('./doc')) {
            fs.mkdirSync('./doc');
        }

        const pdfPath = './doc/orderDetails.pdf';
        const doc = new PDFDocument();
    
        const stream = fs.createWriteStream(pdfPath);
        doc.pipe(stream);
    
        doc.fontSize(20).text("Order Details", { underline: true });
        doc.moveDown();
    
        doc.fontSize(14).text(`Order ID: ${data.ROWID}`);
        doc.text(`Total: ₹${data.Total}`);
        doc.text(`Status: ${data.Status}`);
        doc.text(`${itemsString}`)
        doc.moveDown();
    
        doc.text("Thanks for using Store Management System ");
        doc.end();
    
        await new Promise(resolve => stream.on('finish', resolve));
    
        let config = {
            from_email: '1muralirv@gmail.com',  
            to_email: ["muralitharannvp@gmail.com"],
            subject: 'Order Details - PDF Attached',
            content: `Hello, your order details PDF is attached.`,
            attachments: [
                fs.createReadStream(pdfPath)
            ]
        };
    
        let mailPromise = await this.email.sendMail(config);
        return mailPromise;
    }
}

module.exports=orderStore;