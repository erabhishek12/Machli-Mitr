import {describe,it,expect} from 'vitest';
import {INITIAL,updateWater,waterRisk,unionizedAmmonia,evolveFish,makeFish} from './model';

describe('Machli Mitr teaching model',()=>{
 it('uses the requested illustrative starting values',()=>{expect(INITIAL.ph).toBe(7.4);expect(INITIAL.temperature).toBe(28);expect(INITIAL.do).toBe(6.5)});
 it('keeps displayed water controls within model bounds',()=>{const x=updateWater({...INITIAL,do:0,ammonia:4.99,pollution:99},3600);expect(x.do).toBeGreaterThanOrEqual(0);expect(x.do).toBeLessThanOrEqual(15);expect(x.ammonia).toBeLessThanOrEqual(5)});
 it('shows reduced oxygen and accumulating organic load without aeration',()=>{const w={...INITIAL,do:3,aerator:0,feed:90,pollution:60};const next=updateWater(w,240);expect(next.do).toBeLessThan(w.do);expect(next.ammonia).toBeGreaterThan(w.ammonia)});
 it('models gradual aerator response rather than an instant jump',()=>{const w={...INITIAL,do:2,aerator:90};const next=updateWater(w,10);expect(next.do).toBeGreaterThan(w.do);expect(next.do-w.do).toBeLessThan(1)});
 it('uses pH and temperature in the un-ionized ammonia calculation',()=>{const base={...INITIAL,ammonia:.1};expect(unionizedAmmonia({...base,ph:8.8})).toBeGreaterThan(unionizedAmmonia({...base,ph:7.2}));});
 it('assigns higher warning severity to poor monitored conditions',()=>{expect(waterRisk(INITIAL).score).toBeLessThan(waterRisk({...INITIAL,do:1,ph:5.2,temperature:39,ammonia:.3,pollution:90}).score)});
 it('evolves fish stress over time, not immediately',()=>{const fish=makeFish(3);const first=evolveFish(fish,{...INITIAL,do:2},1);const later=evolveFish(first,{...INITIAL,do:2},60);expect(first[0].stress).toBeGreaterThan(fish[0].stress);expect(first[0].health).toBeGreaterThan(later[0].health)});
});
