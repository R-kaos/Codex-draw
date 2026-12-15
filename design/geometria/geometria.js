/* RKAOS Geometry · dependency-free, browser + Node. Dimensions in CSS px (or dp/pt when used as pure numbers). */
(function(root,factory){
 const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RkaosGeometry=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 const CUT=1-Math.PI/4;
 const dimension=(v,name)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw new RangeError(name+' must be a finite nonnegative number');return v};
 const positive=(v,name)=>{dimension(v,name);if(!v)throw new RangeError(name+' must be greater than zero');return v};
 function radius({width,height,radius:requested,shape='round'}){
  positive(width,'width');positive(height,'height');
  if(!['round','pill'].includes(shape))throw new RangeError('shape');
  const limit=Math.min(width,height)/2;
  return shape==='pill'?limit:Math.min(dimension(requested,'radius'),limit);
 }
 function cornerCut(r){return dimension(r,'radius')**2*CUT}
 function textCorrection(r){return dimension(r,'radius')*CUT}
 function nestedRadius(outer,inset){return Math.max(0,dimension(outer,'outer')-dimension(inset,'inset'))}
 function geometry({width=200,height=44,shape='pill',radius:requested=12,icon=20,base=16,gap=8,minInset=4,start='icon',end='text',wrap=false}={}){
  positive(width,'width');positive(height,'height');dimension(icon,'icon');dimension(base,'base');dimension(gap,'gap');dimension(minInset,'minInset');
  if(!['icon','text','none'].includes(start)||!['icon','text','none'].includes(end))throw new RangeError('edge');
  const r=radius({width,height,radius:requested,shape});
  const concentric=shape==='pill'&&!wrap&&width>=height&&icon<=height&&r-icon/2>=minInset;
  // Cap center and glyph-box center coincide only under these conditions.
  const iconPadding=concentric?r-icon/2:Math.max(minInset,base);
  // Area-equivalent correction is a starting heuristic, not a visual universal.
  const textPadding=Math.max(minInset,base+(wrap?0:textCorrection(r)));
  const pad=edge=>edge==='icon'?iconPadding:edge==='text'?textPadding:Math.max(minInset,base);
  const paddingStart=pad(start),paddingEnd=pad(end);
  return Object.freeze({radius:r,cutArea:cornerCut(r),textCorrection:wrap?0:textCorrection(r),iconPadding,paddingStart,paddingEnd,concentric,contentWidth:Math.max(0,width-paddingStart-paddingEnd),fitsIcon:icon<=Math.max(0,width-paddingStart-paddingEnd),gap});
 }
 function audit({outer,inner,inset,tolerance=.5}){
  dimension(inner,'inner');dimension(tolerance,'tolerance');const expected=nestedRadius(outer,inset),delta=inner-expected;
  return Object.freeze({expected,delta,passes:Math.abs(delta)<=tolerance});
 }
 return Object.freeze({version:'1.0.0',CUT,radius,cornerCut,textCorrection,nestedRadius,geometry,audit});
});
