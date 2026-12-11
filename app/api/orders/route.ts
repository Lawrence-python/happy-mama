import {catalog,saveOrder,localMutation} from '../../../lib/store';
import {calculate,validateCustomer} from '../../../lib/shop';
import {randomUUID} from 'node:crypto';
export async function POST(req:Request){
 if(!localMutation(req))return Response.json({error:'僅限本機訂單體驗。'},{status:403});
 try{const {lines,customer,consent,expectedTotal}=await req.json();
 if(consent!==true)throw new Error('請確認本機體驗說明。');
 const quote=calculate(lines,await catalog());
 if(expectedTotal!==quote.total)return Response.json({error:'售價已更新，請重新整理購物袋後確認。'},{status:409});
 validateCustomer(customer,quote.items.some(i=>i.variantId!=='pickup'));
 const id=`HM-${randomUUID().slice(0,8).toUpperCase()}`;
 const order={id,status:'local-draft',createdAt:new Date().toISOString(),customer:{name:customer.name.trim(),email:customer.email,phone:customer.phone,address:customer.address||''},...quote};
 await saveOrder(order,id);return Response.json(order,{status:201});
 }catch(e){return Response.json({error:(e as Error).message},{status:400});}
}
