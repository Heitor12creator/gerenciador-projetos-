const axios = require('axios');
exports.consultar = async (prazo) => {
  try {
    const {data}=await axios.get(`https://brasilapi.com.br/api/feriados/v1/${prazo.slice(0,4)}`,{timeout:5000});
    const feriado=data.find(f=>f.date===prazo);
    return {consulta:'realizada',feriado:feriado?.name || null,aviso:feriado ? `O prazo coincide com ${feriado.name}.` : null};
  } catch { return {consulta:'indisponivel',feriado:null,aviso:'Não foi possível consultar os feriados.'}; }
};
