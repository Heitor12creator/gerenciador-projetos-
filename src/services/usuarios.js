const repo=require('../models/usuarios');
const crud=require('./crud');
const fail=message=>{throw Object.assign(new Error(message),{status:400});};
module.exports=crud(repo,d=>{
 if(!d||typeof d!=='object') fail('Dados inválidos');
 for(const f of ['nome', 'email']) if(typeof d[f]!=='string'||!d[f].trim()) fail('Campo obrigatório: '+f);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) fail('E-mail inválido');
});
