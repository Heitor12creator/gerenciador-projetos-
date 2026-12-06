const repo=require('../models/tarefas');
const crud=require('./crud');
const fail=message=>{throw Object.assign(new Error(message),{status:400});};
module.exports=crud(repo,d=>{
 if(!d||typeof d!=='object') fail('Dados inválidos');
 for(const f of ['titulo', 'descricao', 'status', 'prazo']) if(typeof d[f]!=='string'||!d[f].trim()) fail('Campo obrigatório: '+f);
 if(!Number.isInteger(d.projeto_id)||d.projeto_id<=0) fail('projeto_id inválido');
 if(!['pendente','em_andamento','concluida'].includes(d.status)) fail('Status inválido');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d.prazo)||!Number.isFinite(Date.parse(d.prazo))||new Date(d.prazo).toISOString().slice(0,10)!==d.prazo) fail('Prazo inválido');
}, async item=>({...item,calendario:await require('./feriados').consultar(item.prazo)}));
