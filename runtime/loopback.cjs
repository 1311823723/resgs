// 仅用于本地测试。限制项目默认的监听地址和数据库连接。
const net = require('node:net');
const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (...args) {
  const cb = args.find(x => typeof x === 'function');
  if (Number(args[0]?.port ?? args[0]) !== 12699) throw Error('Unexpected listen port');
  return listen.call(this, {host:'127.0.0.1',port:Number(process.env.SANDBOX_PORT)}, ...(cb?[cb]:[]));
};
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const opts = Array.isArray(args[0]) ? args[0][0] : args[0];
  if (!opts || !['localhost','127.0.0.1'].includes(opts.host) || Number(opts.port)!==12698)
    throw Error('Unexpected outbound connection');
  opts.host = '127.0.0.1';
  opts.port = Number(process.env.SANDBOX_DBPORT||27698);
  return connect.apply(this,args);
};
const fs = require('node:fs');
const exists = fs.existsSync;
fs.existsSync = function (name) {
  if (name === '/etc/environment' || /[\\\/]\.env(\.|$)/.test(String(name))) return false;
  return exists(name);
};
