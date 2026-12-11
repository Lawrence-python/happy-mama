import assert from 'node:assert/strict';
const base='http://127.0.0.1:3000';
const headers={'Content-Type':'application/json',Origin:base};
const original=await (await fetch(base+'/api/catalog')).json();
const prices=Object.fromEntries(original.flatMap(p=>p.variants.map(v=>[`${p.id}:${v.id}`,v.price])));
const lines=[{productId:'fresh',variantId:'delivery',quantity:3}];
const customer={name:'測試顧客',email:'test@example.com',phone:'0912345678',address:'測試市測試區測試路一號'};
const submit=(body,h=headers)=>fetch(base+'/api/orders',{method:'POST',headers:h,body:JSON.stringify(body)});
assert.equal((await submit({lines,customer,consent:true,expectedTotal:1})).status,409);
assert.equal((await submit({lines,customer:{...customer,phone:'123'},consent:true,expectedTotal:617})).status,400);
assert.equal((await submit({lines:[{...lines[0],quantity:-2}],customer,consent:true,expectedTotal:0})).status,400);
assert.equal((await submit({lines,customer,consent:false,expectedTotal:617})).status,400);
assert.equal((await submit({lines,customer,consent:true,expectedTotal:617},{...headers,Origin:'https://example.com'})).status,403);
try{
 const updated={...prices,'tea:original':125,'tea:gift':320};
 const r=await fetch(base+'/api/catalog',{method:'PATCH',headers,body:JSON.stringify({prices:updated})});assert.equal(r.status,200);
 const stored=await (await fetch(base+'/api/catalog')).json();assert.equal(stored[1].variants[0].price,125);
 const invalid=await fetch(base+'/api/catalog',{method:'PATCH',headers,body:JSON.stringify({prices:{...updated,'tea:original':-1}})});assert.equal(invalid.status,400);
 console.log('PASS: stale total, bad phone, negative quantity, consent, cross-origin, persisted price editing, invalid price');
}finally{const restored=await fetch(base+'/api/catalog',{method:'PATCH',headers,body:JSON.stringify({prices})});assert.equal(restored.status,200);console.log('Original catalog restored.');}
