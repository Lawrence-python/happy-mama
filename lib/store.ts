import { promises as fs } from 'node:fs';
import path from 'node:path';
import { defaultCatalog, type Product } from './shop';
const dir=path.join(process.cwd(),'data');
export async function catalog():Promise<Product[]>{try{return JSON.parse(await fs.readFile(path.join(dir,'catalog.json'),'utf8'));}catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT')return defaultCatalog;throw e;}}
export async function saveCatalog(value:Product[]){await fs.mkdir(dir,{recursive:true});await fs.writeFile(path.join(dir,'catalog.json'),JSON.stringify(value,null,2));}
export async function saveOrder(value:unknown,id:string){await fs.mkdir(path.join(dir,'orders'),{recursive:true});await fs.writeFile(path.join(dir,'orders',`${id}.json`),JSON.stringify(value,null,2),{flag:'wx'});}
export function localMutation(req:Request){const url=new URL(req.url),origin=req.headers.get('origin');return ['localhost','127.0.0.1'].includes(url.hostname)&&!!origin&&new URL(origin).host===req.headers.get('host');}
