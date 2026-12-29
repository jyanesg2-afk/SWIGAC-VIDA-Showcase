(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.Showcase=api;
})(typeof globalThis==='object'?globalThis:this,function(){
  function createState(){
    return {
      tickets:[
        {code:'DEMO-001',label:'Entrada general',used:false},
        {code:'DEMO-002',label:'Entrada general',used:false},
        {code:'DEMO-003',label:'Entrada general',used:true}
      ],
      items:[
        {id:'P-01',name:'Cuaderno',stock:24,price:3500},
        {id:'P-02',name:'Botella reutilizable',stock:11,price:5500},
        {id:'P-03',name:'Bolsa de tela',stock:4,price:3000},
        {id:'P-04',name:'Set de notas',stock:0,price:2000}
      ],
      total:0, sold:0, activity:[]
    };
  }
  function admit(state,code){
    const ticket=state.tickets.find(t=>t.code===String(code).trim().toUpperCase());
    if(!ticket) return {ok:false,reason:'unknown'};
    if(ticket.used) return {ok:false,reason:'duplicate'};
    ticket.used=true;
    state.activity.unshift({kind:'ticket',detail:ticket.code});
    return {ok:true,reason:'admitted'};
  }
  function sell(state,id,amount){
    const item=state.items.find(p=>p.id===id);
    if(!item) return {ok:false,reason:'unknownItem'};
    if(!Number.isSafeInteger(amount)||amount<1) return {ok:false,reason:'invalidQuantity'};
    if(amount>item.stock) return {ok:false,reason:'insufficient'};
    const subtotal=amount*item.price;
    item.stock-=amount; state.total+=subtotal; state.sold+=amount;
    state.activity.unshift({kind:'sale',detail:item.name,quantity:amount,subtotal});
    return {ok:true,reason:'sold',subtotal};
  }
  return {createState,admit,sell};
});
