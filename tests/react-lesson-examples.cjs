// JavaScript, TypeScript and React lesson examples (#283): every example that ends with an "// Expected output:" block
// runs under Node, which strips TypeScript types from .mts files, and must print exactly those lines.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
process.chdir(process.env.LEARNING_REPO||path.resolve(__dirname,'..'));
const course=JSON.parse(fs.readFileSync('paths/react/path.json','utf8'));
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'react-examples-'));
const marker='\n// Expected output:\n';let checked=0;
try{
 for(const lesson of course.lessons)for(const section of lesson.sections||[]){
  const example=section.example||'',at=example.lastIndexOf(marker);if(at<0)continue;
  const code=example.slice(0,at),expected=example.slice(at+marker.length).split('\n').map(l=>l.replace(/^\/\/ ?/,''));
  const file=path.join(dir,lesson.id+'-'+checked+'.mts');fs.writeFileSync(file,code+'\n');
  const r=cp.spawnSync(process.execPath,['--no-warnings',file],{encoding:'utf8'});
  const where=lesson.id+': '+section.title;
  assert.equal(r.status,0,where+' runs without an error\n'+r.stderr);
  assert.deepEqual(r.stdout.replaceAll('\r','').trimEnd().split('\n').map(l=>l.trimEnd()),expected,where+' prints its expected output');
  checked++;
 }
}finally{fs.rmSync(dir,{recursive:true,force:true});}
assert.ok(checked>=26,'Every JavaScript, TypeScript and React lesson has a checked example ('+checked+')');
console.log('React lesson examples: '+checked+' examples ran under Node and printed their expected output.');
