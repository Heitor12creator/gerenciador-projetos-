const express=require('express');
module.exports=service=>{
 const r=express.Router();
 const wrap=fn=>(req,res,next)=>Promise.resolve().then(()=>fn(req,res)).catch(next);
 r.param('id',(req,res,next,id)=>/^\d+$/.test(id)&&Number(id)>0&&Number(id)<=2147483647?next():res.status(400).json({erro:'ID inválido'}));
 r.get('/',wrap(async(req,res)=>res.json(await service.list())));
 r.get('/:id',wrap(async(req,res)=>res.json(await service.get(req.params.id))));
 r.post('/',wrap(async(req,res)=>res.status(201).json(await service.create(req.body))));
 r.put('/:id',wrap(async(req,res)=>res.json(await service.update(req.params.id,req.body))));
 r.delete('/:id',wrap(async(req,res)=>{await service.remove(req.params.id);res.status(204).end();}));
 return r;
};
