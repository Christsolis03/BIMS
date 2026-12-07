const nodemailer = require('nodemailer');
const store = require('./excelStore');
const config = require('../config/config');
exports.notify = async ({to,subject,text}) => {
  let mode='simulated', status='SIMULATED';
  if (config.emailMode === 'smtp' && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:String(process.env.SMTP_SECURE)==='true',auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});
    await transport.sendMail({from:process.env.EMAIL_FROM||process.env.SMTP_USER,to,subject,text}); mode='SMTP'; status='SENT';
  }
  await store.insert('Notifications',{id:require('../utils/ids').id('NTF'),recipient:to,subject,body:text,mode,status,createdAt:new Date().toISOString()});
  return {mode,status};
};
