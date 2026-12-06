require('dotenv').config();
const express=require('express');
const app=express();
app.use(express.json());
app.get('/',(req,res)=>res.json({sistema:'Gerenciador de projetos',rotas:['/usuarios','/projetos','/tarefas']}));
for(const name of ['usuarios','projetos','tarefas']) app.use('/'+name,require('./routes/crud')(require('./services/'+name)));
app.use((req,res)=>res.status(404).json({erro:'Rota não encontrada'}));
app.use((err,req,res,next)=>{
 const status=err.status || (['ER_DUP_ENTRY','ER_NO_REFERENCED_ROW_2','ER_DATA_TOO_LONG'].includes(err.code)?400:500);
 res.status(status).json({erro:status===500?'Erro interno do servidor':err.code==='ER_DUP_ENTRY'?'E-mail já cadastrado':err.code==='ER_NO_REFERENCED_ROW_2'?'Entidade relacionada não existe':err.message});
});
app.listen(process.env.PORT||3000,()=>console.log('API iniciada na porta '+(process.env.PORT||3000)));
