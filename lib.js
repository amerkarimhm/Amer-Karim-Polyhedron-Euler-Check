(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Euler=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
const shapes={cube:[8,12,6],tetra:[4,6,4],octa:[6,12,8],prism:[6,9,5]};
function check(raw){
 if(!Array.isArray(raw)||raw.length!==3)throw new Error("أدخل أعداد الرؤوس والأحرف والأوجه.");
 const counts=raw.map((v,i)=>{const n=String(v).trim();if(!/^\d{1,6}$/.test(n)||Number(n)<1)throw new Error('أدخل عددًا صحيحًا موجبًا (حتى 6 أرقام) في خانة '+['الرؤوس','الأحرف','الأوجه'][i]+'.');return Number(n);});
 const [v,e,f]=counts, chi=v-e+f;
 const tests={minimum:v>=4&&e>=6&&f>=4,euler:chi===2,incidence:2*e>=3*v&&2*e>=3*f,simple:e<=v*(v-1)/2};
 return {chi,tests,pass:Object.values(tests).every(Boolean)};
}
function preset(key){if(!Object.hasOwn(shapes,key))return null;return shapes[key].slice();}
return {check,preset};
}));
