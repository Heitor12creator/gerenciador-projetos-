const repo=require('../models/projetos');
const crud=require('./crud');
const fail=message=>{throw Object.assign(new Error(message),{status:400});};
module.exports=crud(repo,d=>{
 if(!d||typeof d!=='object') fail('Dados inválidos');
 for(const f of ['nome', 'descricao']) if(typeof d[f]!=='string'||!d[f].trim()) fail('Campo obrigatório: '+f);
 if(!Number.isInteger(d.usuario_id)||d.usuario_id<=0) fail('usuario_id inválido');
});
