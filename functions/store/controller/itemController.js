import itemStore from "../dataStore/itemStore.js";

export const getItems = (req,res) => {
    const items=new itemStore(req);
    const result=items.getAllRows();
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}


export const insertItems = (req,res) => {
    const {Name,Description,Price}=req.body;
    const items=new itemStore(req);
    const result=items.insertRow({Name:Name,Description:Description,Price:Price});
    result.then((data)=>{
        res.status(201).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}

export const updateItems = (req,res) => {
    const {id}=req.params;
    const {Name,Description,Price}=req.body;
    const items=new itemStore(req);
    const result=items.updateRow({Name:Name,Description:Description,Price:Price,ROWID:id});
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}


export const deleteItems = (req,res) => {
    const {id}=req.params;
    const items=new itemStore(req);
    const result=items.deleteRow(id);
    result.then((data)=>{
        res.status(200).json({msg:data});
    }).catch(err=>{
        res.status(400).json({error:err});
    })
}
