(function(root){
"use strict";
function normalize(rows){if(!rows.length)throw Error("Sheet is empty");const header=rows[0].map(v=>String(v??"").trim());if(header.some(x=>!x)||new Set(header).size!==header.length)throw Error("First row must contain unique, nonempty headers");
return{header,body:rows.slice(1).map(r=>{if(r.length>header.length&&r.slice(header.length).some(v=>v!==null&&v!==""))throw Error("Data exceeds header width");return header.map((_,i)=>r[i]??null);})};}
function key(row){return JSON.stringify(row);}
function dedupe(rows){const {header,body}=normalize(rows),seen=new Set(),out=[];for(const r of body){let k=key(r);if(!seen.has(k)){seen.add(k);out.push(r);}}return {rows:[header,...out],removed:body.length-out.length};}
function compare(a,b){const x=normalize(a),y=normalize(b);if(key(x.header)!==key(y.header))throw Error("Sheets must have identical headers in the same order");const rightCount=new Map();for(const row of y.body){const k=key(row);rightCount.set(k,(rightCount.get(k)||0)+1);}
const onlyA=[];for(const row of x.body){const k=key(row),n=rightCount.get(k)||0;if(n)rightCount.set(k,n-1);else onlyA.push(row);}
const onlyB=[];for(const row of y.body){const k=key(row),n=rightCount.get(k)||0;if(n){onlyB.push(row);rightCount.set(k,n-1);}}
return{header:x.header,onlyA,onlyB,matched:x.body.length-onlyA.length};}
const api={dedupe,compare};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ExcelSmartTools=api;
})(typeof window!=="undefined"?window:this);
