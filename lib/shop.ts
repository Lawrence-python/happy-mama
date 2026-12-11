export type Variant = {id:string;label:string;price:number|null};
export type Product = {id:string;name:string;en:string;concept:boolean;variants:Variant[]};
export type Line = {productId:string;variantId:string;quantity:number};
// User-approved provisional demo prices; not official brand pricing.
export const defaultCatalog:Product[] = [
  {
    "id": "fresh",
    "name": "友善平飼初心蛋",
    "en": "Fresh beginnings.",
    "concept": false,
    "variants": [
      {
        "id": "delivery",
        "label": "暫定價（非官方） · 宅配裝 · 約 30 顆／含蛋托",
        "price": 99
      },
      {
        "id": "pickup",
        "label": "暫定價（非官方） · 門市自取 · 約 30 顆／不含蛋托",
        "price": 89
      }
    ]
  },
  {
    "id": "tea",
    "name": "茶葉蛋",
    "en": "Steeped in stories.",
    "concept": true,
    "variants": [
      {
        "id": "original",
        "label": "暫定價（非官方） · 原味包裝 · 概念規格待確認",
        "price": 35
      },
      {
        "id": "gift",
        "label": "暫定價（非官方） · 分享禮盒 · 概念規格待確認",
        "price": 79
      }
    ]
  },
  {
    "id": "braised",
    "name": "滷蛋",
    "en": "A taste of home.",
    "concept": true,
    "variants": [
      {
        "id": "original",
        "label": "暫定價（非官方） · 原味包裝 · 概念規格待確認",
        "price": 30
      },
      {
        "id": "gift",
        "label": "暫定價（非官方） · 分享禮盒 · 概念規格待確認",
        "price": 69
      }
    ]
  },
  {
    "id": "iron",
    "name": "鐵蛋",
    "en": "Small. Bold. Unforgettable.",
    "concept": true,
    "variants": [
      {
        "id": "original",
        "label": "暫定價（非官方） · 原味包裝 · 概念規格待確認",
        "price": 45
      },
      {
        "id": "gift",
        "label": "暫定價（非官方） · 分享禮盒 · 概念規格待確認",
        "price": 89
      }
    ]
  }
];
export function calculate(lines:Line[],catalog:Product[]) {
 if(!Array.isArray(lines)||!lines.length||lines.length>50) throw new Error('請先加入商品。');
 let subtotal=0,boxes=0;
 const items=lines.map(l=>{
  const p=catalog.find(p=>p.id===l.productId),v=p?.variants.find(v=>v.id===l.variantId);
  if(!p||!v||v.price===null||!Number.isSafeInteger(v.price)||v.price<0) throw new Error('商品尚未設定有效售價。');
  if(!Number.isInteger(l.quantity)||l.quantity<1||l.quantity>99) throw new Error('數量須為 1–99。');
  subtotal+=v.price*l.quantity;
  if(p.id==='fresh'&&v.id==='delivery')boxes+=l.quantity;
  return {...l,name:p.name,package:v.label,unitPrice:v.price,total:v.price*l.quantity};
 });
 const shipping=Math.ceil(boxes/2)*160;
 return {items,subtotal,shipping,total:subtotal+shipping,concept:items.some(i=>i.productId!=='fresh')};
}
export function validateCustomer(c:{name?:string;email?:string;phone?:string;address?:string},needsAddress:boolean){
 if(!c||typeof c.name!=='string'||c.name.trim().length<2||c.name.length>60)throw new Error('請輸入完整姓名。');
 if(typeof c.email!=='string'||!/^\S+@\S+\.\S+$/.test(c.email)||c.email.length>150)throw new Error('請輸入有效 Email。');
 if(typeof c.phone!=='string'||!/^09\d{8}$/.test(c.phone))throw new Error('請輸入 09 開頭的 10 碼手機號碼。');
 if(needsAddress&&(typeof c.address!=='string'||c.address.trim().length<6||c.address.length>200))throw new Error('請輸入完整配送地址。');
}
