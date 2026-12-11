import {catalog,saveCatalog,localMutation} from '../../../lib/store';
export async function GET(){return Response.json(await catalog());}
export async function PATCH(req:Request){
 if(!localMutation(req))return Response.json({error:'僅限同來源本機設定。'},{status:403});
 try{const {prices}=await req.json();const current=await catalog();
 for(const p of current)for(const v of p.variants){const price=prices[`${p.id}:${v.id}`];if(price!==null&&(!Number.isSafeInteger(price)||price<0||price>100000))throw new Error('售價須為 0–100000 的整數，或留白。');v.price=price;}
 await saveCatalog(current);return Response.json(current);
 }catch(e){return Response.json({error:(e as Error).message},{status:400});}
}
