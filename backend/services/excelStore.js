const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');
const file = path.join(__dirname, '../data/bims_database.xlsx');
const schemas = {
  Residents: ['id','fullName','address','contact','email','passwordHash','verified','createdAt'],
  'Queue Management': ['id','reference','queueNo','status','createdAt'],
  'Document Requests': ['id','reference','residentId','fullName','address','contact','email','documentType','purpose','queueNo','status','remarks','createdAt','updatedAt'],
  'Community Reports': ['id','residentId','fullName','category','description','location','latitude','longitude','media','status','remarks','createdAt','updatedAt'],
  'Service Requests': ['id','residentId','fullName','serviceType','details','status','remarks','createdAt','updatedAt'],
  Appointments: ['id','residentId','fullName','appointmentType','appointmentDate','timeSlot','status','remarks','createdAt'],
  Announcements: ['id','title','category','description','urgent','published','createdAt','updatedAt'],
  'Request History': ['id','reference','oldStatus','newStatus','remarks','changedBy','changedAt'],
  'Activity Logs': ['id','actor','action','details','createdAt'],
  Notifications: ['id','recipient','subject','body','mode','status','createdAt']
};
let queue = Promise.resolve();
async function workbook() {
  const wb = new ExcelJS.Workbook();
  if (fs.existsSync(file)) await wb.xlsx.readFile(file);
  for (const [name, headers] of Object.entries(schemas)) {
    let ws = wb.getWorksheet(name);
    if (!ws) ws = wb.addWorksheet(name);
    if (ws.rowCount === 0) ws.addRow(headers);
    else if (ws.getRow(1).cellCount === 0) ws.addRow(headers);
  }
  return wb;
}
async function serial(task) {
  const run = queue.then(task, task); queue = run.catch(()=>{}); return run;
}
exports.file = file;
exports.init = () => serial(async()=>{const wb=await workbook(); await wb.xlsx.writeFile(file);});
exports.all = (sheet) => serial(async()=>{const wb=await workbook(); const ws=wb.getWorksheet(sheet); if(!ws) throw new Error('Unknown worksheet'); const headers=schemas[sheet]; return ws.getSheetValues().slice(2).filter(r=>r).map(row=>Object.fromEntries(headers.map((h,i)=>[h,row[i+1] ?? null])));});
exports.insert = (sheet, record) => serial(async()=>{const wb=await workbook(); const ws=wb.getWorksheet(sheet); const headers=schemas[sheet]; ws.addRow(headers.map(h=>record[h] ?? '')); await wb.xlsx.writeFile(file); return record;});
exports.update = (sheet, key, value, changes) => serial(async()=>{const wb=await workbook(); const ws=wb.getWorksheet(sheet); const headers=schemas[sheet]; const keyCol=headers.indexOf(key)+1; let found=null; for(let i=2;i<=ws.rowCount;i++){if(String(ws.getCell(i,keyCol).value)===String(value)){for(const [k,v] of Object.entries(changes)){const c=headers.indexOf(k);if(c>=0)ws.getCell(i,c+1).value=v;} found=true;break;}} if(found) await wb.xlsx.writeFile(file); return !!found;});
exports.exportBuffer = async()=>serial(async()=>{const wb=await workbook(); return wb.xlsx.writeBuffer();});
exports.insertDocumentRequest = (record) => serial(async()=>{
  const wb=await workbook();
  const docs=wb.getWorksheet('Document Requests');
  const queues=wb.getWorksheet('Queue Management');
  const today=String(record.createdAt).slice(0,10);
  let count=0;
  for(let i=2;i<=docs.rowCount;i++) if(String(docs.getCell(i,13).value||'').startsWith(today)) count++;
  record.queueNo=`Q-${today.replaceAll('-','')}-${String(count+1).padStart(3,'0')}`;
  docs.addRow(schemas['Document Requests'].map(h=>record[h]??''));
  queues.addRow(schemas['Queue Management'].map(h=>({id:require('../utils/ids').id('QUE'),reference:record.reference,queueNo:record.queueNo,status:record.status,createdAt:record.createdAt})[h]??''));
  await wb.xlsx.writeFile(file);
  return record;
});
