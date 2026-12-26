"use strict";
const $=id=>document.getElementById(id);const books={};let out=null;
function reset(){out=null;$("save").disabled=true;$("result").textContent="";$("status").textContent="";$("preview").replaceChildren();}
function display(rows){rows.slice(0,21).forEach((r,i)=>{const tr=document.createElement("tr");r.forEach(v=>{const cell=document.createElement(i?"td":"th");cell.textContent=v===null?"":String(v);tr.append(cell);});$("preview").append(tr);});}
for(const side of ["A","B"]){
 $("file"+side).onchange=async()=>{reset();delete books[side];let sel=$("sheet"+side);sel.replaceChildren();const f=$("file"+side).files[0];if(!f)return;try{if(!window.XLSX)throw Error("Spreadsheet library could not load. Reload with internet access.");if(!f.name.toLowerCase().endsWith(".xlsx")||f.size>15*1024*1024)throw Error("Select an .xlsx file, up to 15 MB.");const wb=XLSX.read(await f.arrayBuffer(),{type:"array",sheetRows:10002});if($("file"+side).files[0]!==f)return;books[side]=wb;for(const n of wb.SheetNames){const opt=document.createElement("option");opt.value=n;opt.textContent=n;sel.append(opt);}$("status").textContent="Workbook loaded."; }catch(e){$("status").textContent=e.message;}};
 $("sheet"+side).onchange=reset;
}
function rows(side){let wb=books[side];if(!wb)throw Error("Choose workbook "+side);const sheet=wb.Sheets[$("sheet"+side).value];if(!sheet||!sheet["!ref"])throw Error("Worksheet is empty.");const dim=XLSX.utils.decode_range(sheet["!fullref"]||sheet["!ref"]);if(dim.e.r-dim.s.r+1>10001||dim.e.c-dim.s.c+1>100)throw Error("Limit: 10,000 data rows and 100 columns per worksheet");return XLSX.utils.sheet_to_json(sheet,{header:1,defval:null,blankrows:false,raw:true});}
$("mode").onchange=()=>{$("second").hidden=$("mode").value!=="compare";reset();};
$("run").onclick=()=>{reset();try{const a=rows("A");out=XLSX.utils.book_new();
 if($("mode").value==="dedupe"){const r=ExcelSmartTools.dedupe(a);XLSX.utils.book_append_sheet(out,XLSX.utils.aoa_to_sheet(r.rows),"Cleaned");display(r.rows);$("result").textContent=r.removed+" duplicate rows removed";}
 else{const r=ExcelSmartTools.compare(a,rows("B"));XLSX.utils.book_append_sheet(out,XLSX.utils.aoa_to_sheet([r.header,...r.onlyA]),"Only in first");XLSX.utils.book_append_sheet(out,XLSX.utils.aoa_to_sheet([r.header,...r.onlyB]),"Only in second");display([r.header,...r.onlyA]);$("result").textContent=r.matched+" matched · "+r.onlyA.length+" only in first · "+r.onlyB.length+" only in second";}
 $("save").disabled=false;$("status").textContent="Values-only workbook is ready.";
 }catch(e){out=null;$("status").textContent=e.message;}};
$("save").onclick=()=>{if(out)XLSX.writeFile(out,"excel-results.xlsx");};
