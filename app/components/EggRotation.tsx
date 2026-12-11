'use client';
import {useRef,useState,type ReactNode,type PointerEvent} from 'react';
import {motion,useMotionValue,useSpring,useTransform,useReducedMotion} from 'framer-motion';
import {Rotate3D,RotateCcw} from 'lucide-react';

export default function EggRotation({children,className,label}:{children:ReactNode;className:string;label:string}){
 const yaw=useMotionValue(0),pitch=useMotionValue(0);
 const smoothYaw=useSpring(yaw,{stiffness:160,damping:24});
 const smoothPitch=useSpring(pitch,{stiffness:160,damping:24});
 const reduced=useReducedMotion();
 const light=useTransform(reduced?yaw:smoothYaw,[-48,0,48],[.84,1,1.12]);
 const shadow=useTransform(reduced?yaw:smoothYaw,[-48,0,48],['18px','0px','-18px']);
 const [angle,setAngle]=useState(0),[dragging,setDragging]=useState(false);
 const gesture=useRef<{id:number;x:number;y:number;width:number;height:number;yaw:number;pitch:number}|null>(null);
 function turn(y:number,p:number){
  const next=Math.max(-48,Math.min(48,y));
  yaw.set(next);pitch.set(Math.max(-25,Math.min(25,p)));setAngle(Math.round(next));
 }
 function release(e:PointerEvent<HTMLDivElement>){
  if(gesture.current?.id!==e.pointerId)return;
  gesture.current=null;setDragging(false);
  if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
 }
 return <div className={`${className} egg-rotation ${dragging?'is-dragging':''}`} role="group" aria-label={`${label}立體旋轉`} tabIndex={0}
  onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}
  onPointerDown={e=>{
   if(e.button!==0||gesture.current||(e.target as HTMLElement).closest('button,input'))return;
   const b=e.currentTarget.getBoundingClientRect();
   gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,width:b.width,height:b.height,yaw:yaw.get(),pitch:pitch.get()};
   e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.focus({preventScroll:true});setDragging(true);
  }}
  onPointerMove={e=>{
   const g=gesture.current;if(!g||g.id!==e.pointerId)return;
   turn(g.yaw+(e.clientX-g.x)/g.width*120,g.pitch-(e.clientY-g.y)/g.height*70);
  }}
  onPointerUp={release} onPointerCancel={release} onLostPointerCapture={()=>{gesture.current=null;setDragging(false);}}
  onKeyDown={e=>{
   if((e.target as HTMLElement).closest('input,button'))return;
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
   e.preventDefault();e.stopPropagation();
   if(e.key==='Home')turn(0,0);
   else turn(yaw.get()+(e.key==='ArrowRight'?8:e.key==='ArrowLeft'?-8:0),pitch.get()+(e.key==='ArrowDown'?8:e.key==='ArrowUp'?-8:0));
  }}>
  <motion.div className="rotation-body" style={{rotateX:reduced?pitch:smoothPitch,rotateY:reduced?yaw:smoothYaw,transformPerspective:1000,'--egg-light':light,'--egg-shadow-x':shadow} as React.ComponentProps<typeof motion.div>['style']}>
   {children}
  </motion.div>
  <div className="rotation-controls">
   <span className="rotation-hint"><Rotate3D size={16}/> 拖曳旋轉</span>
   <input type="range" min={-48} max={48} step={1} value={angle} aria-label={`${label}左右旋轉角度`} aria-valuetext={`${angle} 度`} onChange={e=>turn(Number(e.target.value),pitch.get())}/>
   <button type="button" aria-label={`${label}旋轉回正`} onClick={()=>turn(0,0)}><RotateCcw size={15}/><span>回正</span></button>
  </div>
 </div>;
}
