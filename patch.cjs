'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const digest = b => crypto.createHash('sha256').update(b).digest('hex');
const patchName = 'ghd-zh-cn-4.0.1.js';
const injection = '<script defer src="' + patchName + '"></script>';
const backupName = '.ghd-zh-cn-4.0.1-backup';

function locate(argv) {
  const i = argv.indexOf('--app-dir');
  if (i >= 0) {
    if (!argv[i + 1]) throw Error('--app-dir requires the resources/app directory.');
    return path.resolve(argv[i + 1]);
  }
  if (!process.env.LOCALAPPDATA) throw Error('LOCALAPPDATA is unavailable. Use --app-dir.');
  return path.join(process.env.LOCALAPPDATA, 'GitHubDesktop', 'app-4.0.1', 'resources', 'app');
}
function ensureStopped() {
  if (process.platform !== 'win32') return;
  const result = cp.execFileSync('tasklist.exe', ['/FI','IMAGENAME eq GitHubDesktop.exe','/FO','CSV','/NH'], {encoding:'utf8',windowsHide:true});
  if (/"GitHubDesktop\.exe"/i.test(result)) throw Error('Close GitHub Desktop completely, then retry.');
}
function run(argv, options = {}) {
  const modes = argv.filter(x => ['install','restore','check'].includes(x));
  if (modes.length !== 1) throw Error('Usage: node patch.cjs install|restore|check [--app-dir ".../resources/app"]');
  const mode = modes[0];
  const dir = locate(argv);
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json'),'utf8'));
  const pkg = JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));
  if (pkg.version !== '4.0.1' || pkg.name !== 'desktop' || pkg.productName !== 'GitHub Desktop') throw Error('This patch only supports GitHub Desktop 4.0.1.');
  const indexPath = path.join(dir,'index.html');
  const runtimePath = path.join(dir,patchName);
  const backupDir = path.join(dir,backupName);
  const backupIndex = path.join(backupDir,'index.html');
  const statePath = path.join(backupDir,'state.json');
  const index = fs.readFileSync(indexPath);

  if (mode === 'restore') {
    if (!fs.existsSync(statePath)) throw Error('No backup created by this patch was found.');
    const saved = JSON.parse(fs.readFileSync(statePath,'utf8'));
    const original = fs.readFileSync(backupIndex);
    if (digest(original) !== saved.originalIndex || saved.originalIndex !== manifest.files['index.html']) throw Error('Backup validation failed.');
    if (digest(index) === saved.originalIndex) { console.log('Already restored.'); return; }
    if (digest(index) !== saved.patchedIndex) throw Error('index.html was modified after installation. Refusing to overwrite it.');
    if (options.checkRunning !== false) ensureStopped();
    fs.writeFileSync(indexPath, original);
    if (fs.existsSync(runtimePath) && digest(fs.readFileSync(runtimePath)) === saved.runtimeHash) fs.unlinkSync(runtimePath);
    console.log('Original English UI restored. Backup retained: ' + backupDir);
    return;
  }

  for (const [name, expected] of Object.entries(manifest.files)) {
    if (name === 'index.html') continue;
    if (digest(fs.readFileSync(path.join(dir,name))) !== expected) throw Error(name + ' does not match the tested 4.0.1 build. No files changed.');
  }
  const runtime = fs.readFileSync(path.join(__dirname,patchName));
  if (digest(runtime) !== manifest.runtimeHash) throw Error('Patch file validation failed.');
  if (index.includes(Buffer.from(injection))) {
    const saved = JSON.parse(fs.readFileSync(statePath,'utf8'));
    if (digest(index) !== saved.patchedIndex || saved.originalIndex !== manifest.files['index.html'] || digest(fs.readFileSync(backupIndex)) !== saved.originalIndex || digest(fs.readFileSync(runtimePath)) !== manifest.runtimeHash) throw Error('Installed patch or backup was modified.');
    console.log('Patch is already installed and verified.');
    return;
  }
  if (digest(index) !== manifest.files['index.html']) throw Error('index.html does not match the original build. No files changed.');
  if (mode === 'check') { console.log('Compatible GitHub Desktop 4.0.1 build verified.'); return; }
  if (fs.existsSync(runtimePath)) throw Error('A file already exists at the patch destination. No files changed.');
  if (options.checkRunning !== false) ensureStopped();
  const html = index.toString('utf8');
  if (!html.includes('</head>')) throw Error('Unsupported HTML entry point.');
  const patched = Buffer.from(html.replace('</head>', injection + '</head>'));
  fs.mkdirSync(backupDir,{recursive:true});
  if (fs.existsSync(backupIndex)) {
    if (digest(fs.readFileSync(backupIndex)) !== digest(index)) throw Error('Existing backup differs. No files changed.');
  } else fs.writeFileSync(backupIndex,index,{flag:'wx'});
  fs.writeFileSync(statePath, JSON.stringify({version:'4.0.1', originalIndex:digest(index), patchedIndex:digest(patched), runtimeHash:digest(runtime)},null,2));
  try {
    fs.writeFileSync(runtimePath,runtime,{flag:'wx'});
    fs.writeFileSync(indexPath,patched);
    if (digest(fs.readFileSync(indexPath)) !== digest(patched)) throw Error('Post-install validation failed.');
  } catch(error) {
    fs.writeFileSync(indexPath,index);
    if (fs.existsSync(runtimePath) && digest(fs.readFileSync(runtimePath)) === manifest.runtimeHash) fs.unlinkSync(runtimePath);
    throw error;
  }
  console.log('Chinese UI patch installed. Restart GitHub Desktop. Backup: ' + backupDir);
}
module.exports = {run};
if (require.main === module) {
  try { run(process.argv.slice(2)); }
  catch(error) { console.error('ERROR: ' + error.message); process.exitCode = 1; }
}
