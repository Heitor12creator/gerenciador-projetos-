const erro=(message,status=400)=>Object.assign(new Error(message),{status});
module.exports=(repo,validate,enrich=async x=>x)=>({
 list:()=>repo.list(),
 async get(id){const item=await repo.get(id);if(!item)throw erro('Registro não encontrado',404);return item;},
 async create(data){validate(data);return enrich(await repo.create(data));},
 async update(id,data){validate(data);await this.get(id);return enrich(await repo.update(id,data));},
 async remove(id){if(!await repo.remove(id))throw erro('Registro não encontrado',404);}
});
