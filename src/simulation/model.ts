export type Species='Rohu'|'Catla'|'Mrigal';
export type View='village'|'pond'|'underwater'|'tank'|'kit'|'farmer';
export type WaterState={ph:number;temperature:number;do:number;turbidity:number;ammonia:number;level:number;algae:number;pollution:number;feed:number;sunlight:number;aerator:number;population:number;transparency:number;wave:number;particles:number};
export type FishState={id:number;species:Species;health:number;stress:number;activity:number;oxygenStress:number;feedResponse:number;depth:number};
export type Reading={time:string;ph:number;temperature:number;do:number;turbidity:number;ammonia:number;health:number;warning:string;action:string};
export const INITIAL:WaterState={ph:7.4,temperature:28,do:6.5,turbidity:38,ammonia:.025,level:82,algae:32,pollution:8,feed:24,sunlight:65,aerator:0,population:12,transparency:66,wave:32,particles:24};
export const phLimit=(ph:number)=>Math.max(0,Math.min(14,ph));
export const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
export function unionizedAmmonia(w:WaterState){const kelvin=w.temperature+273.15;const pKa=0.09018+2729.92/kelvin;return w.ammonia/(1+10**(pKa-w.ph));}
export function waterRisk(w:WaterState){
 const phRisk=w.ph<6.2||w.ph>9?2:w.ph<6.8||w.ph>8.5?1:0;
 const doRisk=w.do<3?2:w.do<5?1:0;
 const tempRisk=w.temperature<18||w.temperature>34?2:w.temperature<22||w.temperature>32?1:0;
 const nh3=unionizedAmmonia(w);const ammoniaRisk=nh3>.05?2:nh3>.02?1:0;
 const pollutionRisk=w.pollution>70?2:w.pollution>40?1:0;
 const score=phRisk+doRisk+tempRisk+ammoniaRisk+pollutionRisk;
 return {score,status:score>=5?'गंभीर':score>=2?'सावधानी':'निगरानी',color:score>=5?'red':score>=2?'amber':'green'} as const;
}
export function equilibriumDO(temp:number){return clamp(14.6-0.39*temp+0.004*temp*temp,4,12);}
export function updateWater(w:WaterState,seconds:number,daylight=1,weather='धूप'){ 
 const d=seconds/60; const sat=equilibriumDO(w.temperature);
 const fishLoad=.012*w.population;
 const aeration=(w.aerator/100)*.16;
 const photosynthesis=(w.algae/100)*.07*(daylight-.42);
 const respiration=(w.algae/100)*.045 + fishLoad + w.pollution*.0009 + w.feed*.00065;
 const next={...w};
 next.do=clamp(w.do+(aeration*(sat-w.do)+photosynthesis-respiration)*d,0,15);
 next.temperature=clamp(w.temperature+((w.sunlight/100)*.004*(daylight-.45)-(w.temperature-25)*.0006)*seconds,5,45);
 next.ammonia=clamp(w.ammonia+(w.feed*.000008+w.pollution*.0000015-w.aerator*.0000004)*seconds,0,5);
 next.pollution=clamp(w.pollution+(w.feed*.000025+w.population*.0002-w.aerator*.00035)*seconds,0,100);
 next.turbidity=clamp(w.turbidity+(w.pollution*.00035+w.algae*.00012-w.aerator*.0001)*seconds,0,500);
 next.algae=clamp(w.algae+((w.sunlight/100)*.00018*w.algae*(1-w.algae/100)-w.pollution*.000035)*seconds,0,100);
 next.feed=clamp(w.feed*.9997**seconds,0,100);
 if(weather==='गर्म दिन')next.temperature=clamp(next.temperature+seconds*.0018,5,45);
 if(weather==='बारिश'){next.temperature=clamp(next.temperature-seconds*.0008,5,45);next.level=clamp(next.level+seconds*.004,0,100);next.turbidity=clamp(next.turbidity+seconds*.006,0,500);}
 return next;
}
export function makeFish(n:number):FishState[]{return Array.from({length:n},(_,i)=>({id:i+1,species:(['Rohu','Catla','Mrigal'] as Species[])[i%3],health:94-(i%4)*2,stress:10+(i%3)*3,activity:80,oxygenStress:0,feedResponse:90,depth:.25+(i%5)*.12}));}
export function evolveFish(fish:FishState[],w:WaterState,seconds:number){
 const risk=waterRisk(w);const bad=(w.do<5?1:0)+(w.ph<6.5||w.ph>9?1:0)+(w.temperature>33||w.temperature<18?1:0)+(w.ammonia>.05?1:0)+(w.pollution>60?1:0);
 return fish.map(f=>{const sensitivity=f.species==='Catla'?1.05:f.species==='Mrigal'?.92:1;const stress=clamp(f.stress+(bad*.055*sensitivity-(bad===0?.055:0))*seconds,0,100);const health=clamp(f.health+(bad===0?.015:-bad*.012)*seconds,0,100);return {...f,stress,health,activity:clamp(92-stress*.62,8,95),oxygenStress:clamp((5-w.do)*28,0,100),feedResponse:clamp(96-stress*.7,5,98),depth:w.do<4?clamp(.12+(f.id%4)*.04,.08,.3):f.depth};});
}
