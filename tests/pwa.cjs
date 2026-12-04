const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const template=fs.readFileSync(require('node:path').join(__dirname,'../scripts/sw-template.js'),'utf8');
const base='https://example.test/learning-notebook/',prefix='learning-notebook:'+encodeURIComponent('/learning-notebook/')+':';
const bodies={'index.html':'home','offline.html':'offline','assets/app.js':'shell-js','content/courses/python.js':'python','paths/python/practice.zip':'zip','content/courses/react.js':'react'};
function config(version='one'){return {version,files:Object.fromEntries(Object.entries(bodies).map(([f,b])=>[f,{hash:crypto.createHash('sha256').update(b).digest('hex'),bytes:b.length}])),shell:['index.html','offline.html','assets/app.js'],courses:[{id:'python',title:'Python',files:['content/courses/python.js','paths/python/practice.zip'],bytes:9},{id:'react',title:'React',files:['content/courses/react.js'],bytes:5}]};}
class Storage{
 constructor(){this.data=new Map();this.deleted=[];}
 async keys(){return [...this.data.keys()];}
 async open(name){if(!this.data.has(name))this.data.set(name,new Map());const map=this.data.get(name),url=k=>typeof k==='string'?k:k.url;return {put:async(k,v)=>{map.set(url(k),v.clone());},match:async k=>map.get(url(k))?.clone(),delete:async k=>map.delete(url(k)),keys:async()=>[...map.keys()].map(url=>new Request(url))};}
 async delete(name){this.deleted.push(name);return this.data.delete(name);}
}
function worker(version='one',storage=new Storage(),courseVersion,tweak){
 const listeners={},state={offline:false,bad:null,claims:0,activations:0,requests:[]};
 const self={location:{href:base+'sw.js'},addEventListener:(t,f)=>listeners[t]=f,clients:{claim:async()=>state.claims++},skipWaiting:async()=>state.activations++};
 const settings=config(version);if(courseVersion)settings.courses.forEach(c=>c.version=courseVersion);if(tweak)tweak(settings);
 const context=vm.createContext({self,caches:storage,Response,Request,URL,AbortSignal,crypto:crypto.webcrypto,fetch:async input=>{const url=typeof input==='string'?input:input.url;state.requests.push(url);if(state.offline)throw Error('network unavailable');const file=new URL(url).pathname.slice('/learning-notebook/'.length);return new Response(state.bad===file?'corrupt':bodies[file]||'online',{status:200});}});
 vm.runInContext(template.replace('__PWA_CONFIG__',JSON.stringify(settings)),context);
 async function event(type,extras={}){let pending;listeners[type]({...extras,waitUntil:p=>pending=p});if(pending)await pending;}
 async function message(type,id,source=base+'index.html'){const replies=[];await event('message',{data:{type,id},source:{url:source},ports:[{postMessage:r=>replies.push(r)}]});return replies;}
 async function fetch(file,mode='cors',method='GET'){let promise;const later=[];listeners.fetch({request:{url:new URL(file,base).href,mode,method},respondWith:p=>promise=p,waitUntil:p=>later.push(p)});const response=promise?await promise:null;await Promise.all(later);return response;}
 return {storage,state,event,message,fetch,status:async()=>{const replies=await message('STATUS');return replies.at(-1).data;}};
}
// Build uses explicit published inventory, with no dependence on repository content.
{
 const path=require('node:path'),root=path.resolve('pwa-fixture');
 const ready=[{id:'python',title:'Python',status:'ready',publicFiles:['practice.zip']},{id:'financial-foundations',title:'Finance',status:'ready',publicFiles:['runtime.js']},{id:'future',status:'planned',publicFiles:[]}];
 const files=['index.html','offline.html','manifest.webmanifest','content/catalog.js','content/search.js','assets/app.js','paths/python-problem-solving/runtime/pyodide.js','content/courses/python.js','paths/python/practice.zip','content/courses/financial-foundations.js','paths/financial-foundations/runtime.js','course.html','handbook.html','practice/sample-positions.csv','practice/answers.md'];
 const data=new Map(files.map(f=>[path.join(root,f),Buffer.from(f)]));data.set(path.join(root,'scripts/sw-template.js'),Buffer.from(template));
 const writes=new Map(),fakeFs={readFileSync:(f,enc)=>{const b=data.get(f);if(!b)throw Error('Missing fixture '+f);return enc?b.toString():b;},writeFileSync:(f,s)=>writes.set(f,s)};
 const mod={exports:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/pwa-build.cjs'),'utf8'),{module:mod,require:id=>id==='node:fs'?fakeFs:id==='./manifest.cjs'?{readPaths:()=>ready}:require(id)});
 const first=mod.exports.configFor(root,files),again=mod.exports.configFor(root,[...files].reverse());assert.equal(first.version,again.version);assert.equal(first.courses.length,2);assert.ok(first.shell.includes('assets/app.js'));assert.ok(!first.shell.includes('paths/python/practice.zip'));assert.ok(first.courses.find(c=>c.id==='financial-foundations').files.includes('handbook.html'));assert.throws(()=>mod.exports.configFor(root,files.filter(f=>f!=='paths/python/practice.zip')),/not published/);
 // #151: the search index and Mermaid are not precached with the shell; they have their own hash-named entry.
 assert.ok(!first.shell.includes('content/search.js'));assert.deepEqual([...first.extras.files],['content/search.js']);assert.equal(first.extras.bytes,Buffer.from('content/search.js').length);
 assert.equal(JSON.stringify(first.runtime.files),JSON.stringify(['paths/python-problem-solving/runtime/pyodide.js']),'The browser Python runtime is listed for keeping');assert.ok(!first.shell.includes('paths/python-problem-solving/runtime/pyodide.js'));
 {const withRuntime=[...ready,{id:'python-problem-solving',title:'Problems',status:'ready',publicFiles:['runtime/pyodide.js','practice/cases.json']},{id:'design-patterns',title:'Patterns',status:'ready',runExamples:true,publicFiles:['collaboration.py']},{id:'system-design',title:'Design',status:'ready',lessons:[{id:'scaling'},{id:'consistent-hashing',runExamples:true}],publicFiles:[]},{id:'react',title:'React',status:'ready',lessons:[{id:'state'}],publicFiles:[]}],extra=['content/courses/system-design.js','content/courses/react.js','content/courses/python-problem-solving.js','paths/python-problem-solving/runtime/pyodide.js','paths/python-problem-solving/practice/cases.json','content/courses/design-patterns.js','paths/design-patterns/collaboration.py'];
  for(const x of extra)data.set(path.join(root,x),Buffer.from(x));
  const shared={exports:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/pwa-build.cjs'),'utf8'),{module:shared,require:id=>id==='node:fs'?fakeFs:id==='./manifest.cjs'?{readPaths:()=>withRuntime}:require(id)});
  const built=shared.exports.configFor(root,[...files,...extra]),c=built.courses,rt='paths/python-problem-solving/runtime/pyodide.js',files_=id=>c.find(x=>x.id===id).files,runs=id=>c.find(x=>x.id===id).runtime===true;
  // #150: no course lists the runtime; courses that run Python are marked and the worker keeps one shared copy.
  assert.ok(c.every(x=>!x.files.includes(rt)),'No course copies the Python runtime into its own files');
  assert.deepEqual(c.filter(x=>x.runtime).map(x=>x.id).sort(),['design-patterns','python','python-problem-solving','system-design'],'Courses that run Python are marked: whole courses and one with a single lab lesson');
  assert.ok(files_('python-problem-solving').includes('paths/python-problem-solving/practice/cases.json'),'The runtime publisher keeps its other files');
  assert.ok(files_('design-patterns').includes('paths/design-patterns/collaboration.py'),'Practice modules are still saved with their course');
  assert.ok(!runs('react'),'A course without runnable examples is not marked');
  assert.deepEqual([...built.runtime.files],[rt]);assert.equal(built.runtime.bytes,Buffer.from(rt).length,'The runtime size is counted once, on its own');}
 // The inventory hashes the published copy, which carries ?v= tokens the source lacks; otherwise no worker installs.
 for(const f of files)data.set(path.join('output',f),data.get(path.join(root,f)));data.set(path.join('output',files[0]),Buffer.from('stamped-page'));
 mod.exports.buildPwa(root,'output',files);assert.ok(!writes.get(path.join('output','sw.js')).includes('__PWA_CONFIG__'));assert.ok(writes.get(path.join('output','sw.js')).includes(require('node:crypto').createHash('sha256').update('stamped-page').digest('hex')),'The worker inventory hashes the published bytes');data.set(path.join(root,'assets/app.js'),Buffer.from('changed-ui'));const ui=mod.exports.configFor(root,files);assert.notEqual(ui.version,first.version);assert.equal(ui.runtime.version,first.runtime.version,'A publication that leaves the runtime alone keeps its cache name');assert.equal(ui.extras.version,first.extras.version,'and the same for diagrams and search');assert.equal(ui.courses[0].version,first.courses[0].version);data.set(path.join(root,'paths/python/practice.zip'),Buffer.from('changed-course'));const changed=mod.exports.configFor(root,files);assert.notEqual(changed.courses[0].version,first.courses[0].version);
}
(async()=>{
 // Successful installation is byte-verified, and partial or corrupt shells roll back.
 const w=worker();await w.event('install');assert.equal((await w.status()).shellReady,true);assert.equal(w.state.activations,0,'installation must not force activation');
 const broken=worker();broken.state.bad='offline.html';await assert.rejects(broken.event('install'),/changed during download/);assert.equal((await broken.storage.keys()).includes(prefix+'shell:one'),false);
 const offlineInstall=worker();offlineInstall.state.offline=true;await assert.rejects(offlineInstall.event('install'));assert.equal((await offlineInstall.storage.keys()).includes(prefix+'shell:one'),false);
 // Course download publishes a record only after all files are present.
 let replies=await w.message('SAVE_COURSE','python');assert.equal(replies.at(-1).ok,true);assert.equal(replies.filter(r=>r.progress).length,2);assert.equal((await w.status()).courses[0].saved,true);
 const registry=await w.storage.open(prefix+'downloads'),key=base+'__offline-course/python';
 // #151: a second download copies unchanged files from the saved copy instead of fetching them again.
 {const before=w.state.requests.length;assert.equal((await w.message('SAVE_COURSE','python')).at(-1).ok,true);assert.equal(w.state.requests.length,before,'unchanged files are reused, not downloaded');}
 const reused=await (await w.storage.open(prefix+'downloads')).match(key).then(r=>r.json());const prior=reused;
 // A copy whose bytes no longer match is not reused; the download then fails on corrupt network bytes and changes nothing.
 await (await w.storage.open(prior.cache)).put(base+'paths/python/practice.zip',new Response('stale'));
 w.state.bad='paths/python/practice.zip';replies=await w.message('SAVE_COURSE','python');assert.equal(replies.at(-1).ok,false);assert.deepEqual(await (await registry.match(key)).json(),prior);assert.equal((await w.status()).courses[0].saved,true);assert.equal((await w.storage.keys()).filter(k=>k.startsWith(prefix+'course:')).length,1,'failed staging cache removed');w.state.bad=null;
 // Incomplete cache records are never advertised as saved.
 const savedCache=await w.storage.open(prior.cache);await savedCache.delete(base+'paths/python/practice.zip');assert.equal((await w.status()).courses[0].saved,false);assert.equal((await w.status()).courses[0].outdated,true);await w.message('SAVE_COURSE','python');
 // Cache-first offline shell and chosen course; unsaved content is explicit 503.
 w.state.offline=true;assert.equal(await (await w.fetch('index.html?v=new','navigate')).text(),'home');assert.equal(await (await w.fetch('content/courses/python.js')).text(),'python');assert.equal((await w.fetch('content/courses/react.js')).status,503);assert.equal(await (await w.fetch('unknown-page','navigate')).text(),'offline');assert.equal(await w.fetch('https://elsewhere.test/file'),null);assert.equal(await w.fetch('assets/app.js','cors','POST'),null);assert.equal(await w.fetch('not-in-inventory.txt'),null);
 // Update is explicit. Activation preserves selections, reports old downloads as outdated,
 // clears this scope's stale shell caches, and leaves other apps untouched.
 w.state.offline=false;await w.storage.open(prefix+'course:abandoned');await w.storage.open('other-app:cache');await w.storage.open('learning-notebook:%2Felsewhere%2F:shell:one');const update=worker('two',w.storage);await update.event('install');await update.message('ACTIVATE_UPDATE');assert.equal(update.state.activations,1);await update.event('activate');assert.equal(update.state.claims,1);assert.equal((await update.storage.keys()).includes(prefix+'shell:one'),false);assert.equal((await update.storage.keys()).includes(prefix+'course:abandoned'),true,'activation must not delete another worker staging download');assert.equal((await update.status()).courses[0].outdated,true);assert.equal((await update.status()).courses[0].saved,false);update.state.offline=true;assert.equal(await (await update.fetch('content/courses/python.js')).text(),'python','an outdated download still serves offline (#147)');assert.equal((await update.fetch('content/courses/react.js')).status,503,'a course never saved is still unavailable offline');update.state.offline=false;
 {const before=update.state.requests.length;await update.fetch('content/courses/python.js');assert.equal(update.state.requests.length,before+1,'online, an outdated course is read from the network, not the old copy');}
 // UPDATE_COURSE refreshes only a saved, outdated course, once, and never saves one the learner did not choose.
 {let before=update.state.requests.length;assert.equal((await update.message('UPDATE_COURSE','react')).at(-1).ok,true);assert.equal(update.state.requests.length,before,'an unsaved course is not downloaded');assert.equal((await update.status()).courses.find(c=>c.id==='react').saved,false);
  assert.equal((await update.message('UPDATE_COURSE','python')).at(-1).ok,true);assert.equal((await update.status()).courses[0].saved,true);assert.equal((await update.status()).courses[0].outdated,false);
  before=update.state.requests.length;await update.message('UPDATE_COURSE','python');assert.equal(update.state.requests.length,before,'an up-to-date course is not downloaded again');}
 // Remove is confined to course cache/registry; the worker has no progress-storage API.
 await update.message('REMOVE_COURSE','python');assert.equal(await registry.match(key),undefined);assert.equal((await update.status()).courses[0].saved,false);assert.equal((await update.status()).shellReady,true);assert.ok((await update.storage.keys()).includes('other-app:cache'));assert.ok((await update.storage.keys()).includes('learning-notebook:%2Felsewhere%2F:shell:one'));assert.ok(!/localStorage|indexedDB/.test(template));
 assert.deepEqual(await update.message('SAVE_COURSE','react','https://evil.test/learning-notebook/'),[]);assert.deepEqual(await update.message('ACTIVATE_UPDATE',null,'https://example.test/other/'),[]);assert.equal(update.state.activations,1);assert.equal((await update.message('UNKNOWN')).at(-1).ok,false);assert.equal((await update.message('SAVE_COURSE','missing')).at(-1).ok,false);
 const empty=worker();empty.state.offline=true;assert.equal((await empty.fetch('unknown','navigate')).status,503);
 // A UI-only publication keeps intact course downloads; a changed course becomes outdated.
 const stable=worker('ui-one',new Storage(),'course-one');await stable.event('install');await stable.message('SAVE_COURSE','python');const uiUpdate=worker('ui-two',stable.storage,'course-one');await uiUpdate.event('install');await uiUpdate.event('activate');assert.equal((await uiUpdate.status()).courses[0].saved,true);uiUpdate.state.offline=true;assert.equal(await (await uiUpdate.fetch('content/courses/python.js')).text(),'python');const changed=worker('ui-three',stable.storage,'course-two');assert.equal((await changed.status()).courses[0].outdated,true);
 // Cleanup failure after commit must not invalidate the new complete download.
 const commit=worker();await commit.message('SAVE_COURSE','python');const committedRegistry=await commit.storage.open(prefix+'downloads');const old=await (await committedRegistry.match(key)).json();const originalDelete=commit.storage.delete.bind(commit.storage);commit.storage.delete=async name=>{if(name===old.cache)throw Error('cleanup unavailable');return originalDelete(name);};assert.equal((await commit.message('SAVE_COURSE','python')).at(-1).ok,true);assert.equal((await commit.status()).courses[0].saved,true);
 // Eviction of shared shell files invalidates offline readiness; save repairs them.
 const evicted=worker();await evicted.event('install');await evicted.message('SAVE_COURSE','python');await evicted.storage.delete(prefix+'shell:one');assert.equal((await evicted.status()).courses[0].saved,false);assert.equal((await evicted.status()).shellReady,false);await evicted.message('SAVE_COURSE','python');assert.equal((await evicted.status()).courses[0].saved,true);
 // A file listed by two courses (the shared Python runtime) is served offline when either course is saved.
 {bodies['paths/shared/runtime.js']='runtime';
  const shared=worker('shared',new Storage(),undefined,s=>s.courses.forEach(c=>c.files.push('paths/shared/runtime.js')));await shared.event('install');
  assert.equal((await shared.message('SAVE_COURSE','react')).at(-1).ok,true);shared.state.offline=true;
  assert.equal(await (await shared.fetch('paths/shared/runtime.js')).text(),'runtime','The second owner serves the shared file');
  delete bodies['paths/shared/runtime.js'];}
 // The Python runtime is kept after its first verified download: later runs and later publications serve it
 // without the network, a changed runtime replaces it, and corrupt bytes are never kept.
 {const file='paths/python-problem-solving/runtime/pyodide.asm.wasm',url=base+file;bodies[file]='wasm-bytes';
  const withRuntime=(v,rv)=>s=>{s.runtime={version:rv,files:[file]};};
  const first=worker('pub-one',new Storage(),undefined,withRuntime('pub-one','rt-one'));await first.event('install');await first.event('activate');
  assert.equal(await (await first.fetch(file)).text(),'wasm-bytes');assert.ok((await first.storage.keys()).includes(prefix+'runtime:rt-one'));
  const before=first.state.requests.length;assert.equal(await (await first.fetch(file)).text(),'wasm-bytes');assert.equal(first.state.requests.length,before,'The second run does not use the network');
  const next=worker('pub-two',first.storage,undefined,withRuntime('pub-two','rt-one'));await next.event('install');await next.event('activate');next.state.offline=true;
  assert.equal(await (await next.fetch(file)).text(),'wasm-bytes','A new publication keeps the runtime it did not change');
  const changed=worker('pub-three',first.storage,undefined,withRuntime('pub-three','rt-two'));await changed.event('install');await changed.event('activate');
  assert.ok(!(await changed.storage.keys()).includes(prefix+'runtime:rt-one'),'A changed runtime drops the old copy');
  changed.state.bad=file;assert.equal(await (await changed.fetch(file)).text(),'corrupt');assert.equal(await (await changed.storage.open(prefix+'runtime:rt-two')).match(url),undefined,'Bytes that fail the hash are not kept');
  changed.state.bad=null;await changed.fetch(file);changed.state.offline=true;assert.equal(await (await changed.fetch(file)).text(),'wasm-bytes');
  const other=worker('pub-one',new Storage());await other.fetch('paths/python/practice.zip');assert.deepEqual((await other.storage.keys()).filter(k=>k.includes(':runtime:')),[],'Other files are not kept this way');
  delete bodies[file];}
 // #150: two courses that run Python share one kept runtime: saving both downloads it once, removing one keeps it,
 // offline both serve it, and a course counts as saved only while the runtime is complete.
 {const file='paths/python-problem-solving/runtime/pyodide.asm.wasm',url=base+file;bodies[file]='wasm-bytes';
  const both=worker('rt-share',new Storage(),undefined,s=>{s.runtime={version:'rt-one',files:[file],bytes:10};s.courses.forEach(c=>c.runtime=true);});
  await both.event('install');await both.event('activate');
  const runtimeFetches=()=>both.state.requests.filter(u=>u===url).length;
  assert.equal((await both.message('SAVE_COURSE','python')).at(-1).ok,true);assert.equal(runtimeFetches(),1);
  assert.equal((await both.message('SAVE_COURSE','react')).at(-1).ok,true);assert.equal(runtimeFetches(),1,'the second course reuses the kept runtime');
  const st=await both.status();assert.ok(st.courses.every(c=>c.saved&&c.runtime));assert.deepEqual({...st.runtime},{bytes:10,ready:true});
  for(const k of (await both.storage.keys()).filter(k=>k.includes(':course:')))assert.equal(await (await both.storage.open(k)).match(url),undefined,'no course cache holds the runtime');
  await both.message('REMOVE_COURSE','python');both.state.offline=true;assert.equal(await (await both.fetch(file)).text(),'wasm-bytes','removing one course keeps the runtime for the other');both.state.offline=false;
  await (await both.storage.open(prefix+'runtime:rt-one')).delete(url);assert.equal((await both.status()).courses.find(c=>c.id==='react').outdated,true,'an evicted runtime makes its courses incomplete');
  await both.message('UPDATE_COURSE','react');assert.equal(runtimeFetches(),2);assert.equal((await both.status()).courses.find(c=>c.id==='react').saved,true,'updating restores it');
  delete bodies[file];}
 // #151: diagrams and search are not part of the shell. They are kept on first use or when a course is saved, a
 // publication that leaves them alone carries them over, and a course counts as saved only with them.
 {const file='assets/vendor/mermaid.tiny.js',url=base+file;bodies[file]='diagrams';
  const a=worker('x-one',new Storage(),undefined,s=>{s.extras={version:'ex-one',files:[file],bytes:8};});await a.event('install');assert.ok(!a.state.requests.includes(url),'install does not fetch diagrams');
  assert.equal(await (await a.fetch(file)).text(),'diagrams');assert.ok((await (await a.storage.open(prefix+'extras:ex-one')).match(url)),'kept on first use');
  a.state.offline=true;assert.equal(await (await a.fetch(file)).text(),'diagrams','served offline after first use');a.state.offline=false;
  const fresh=worker('x-one',new Storage(),undefined,s=>{s.extras={version:'ex-one',files:[file],bytes:8};});await fresh.event('install');
  assert.deepEqual({...(await fresh.status()).extras},{bytes:8,ready:false});
  await fresh.message('SAVE_COURSE','react');const st=await fresh.status();assert.equal(st.extras.ready,true,'saving a course keeps them');assert.equal(st.courses.find(c=>c.id==='react').saved,true);
  await (await fresh.storage.open(prefix+'extras:ex-one')).delete(url);assert.equal((await fresh.status()).courses.find(c=>c.id==='react').outdated,true,'evicted extras make saved courses incomplete');
  await fresh.message('UPDATE_COURSE','react');assert.equal((await fresh.status()).courses.find(c=>c.id==='react').saved,true);
  // A UI-only publication: the shell is installed from unchanged copies and the extras cache is kept.
  const next=worker('x-two',fresh.storage,undefined,s=>{s.extras={version:'ex-one',files:[file],bytes:8};});await next.event('install');await next.event('activate');
  assert.equal(next.state.requests.length,0,'an unchanged shell is copied, not downloaded');assert.ok((await next.storage.keys()).includes(prefix+'extras:ex-one'));
  // Changed extras get a new cache; unchanged bytes still carry over from the old one before it is removed.
  const moved=worker('x-three',fresh.storage,undefined,s=>{s.extras={version:'ex-two',files:[file],bytes:8};});await moved.event('install');await moved.event('activate');
  assert.ok(!(await moved.storage.keys()).includes(prefix+'extras:ex-one'));assert.ok(await (await moved.storage.open(prefix+'extras:ex-two')).match(url),'carried over on install');assert.equal(moved.state.requests.length,0);
  delete bodies[file];}
 // Learners see the worker's own sentences; a browser exception becomes one plain sentence.
 {const bad=worker();bad.state.bad='paths/python/practice.zip';const failed=(await bad.message('SAVE_COURSE','python')).at(-1);assert.equal(failed.ok,false);assert.match(failed.error,/changed during download/);
  const raw=worker();raw.state.offline=true;const lost=(await raw.message('SAVE_COURSE','python')).at(-1);assert.equal(lost.ok,false);assert.equal(lost.error,'Offline storage could not complete this request.');assert.ok(!/network unavailable/.test(lost.error));}
 console.log('PWA worker: integrity, rollback, atomic downloads, scope isolation, updates, offline routing and files shared between courses, and the kept Python runtime verified.');
})().catch(error=>{console.error(error);process.exitCode=1;});

// A first install is not an update; only a distinct waiting worker behind an active one is.
{
 const ui=fs.readFileSync(require('node:path').join(__dirname,'../assets/js/notebook-pwa.js'),'utf8');
 const notice=ui.slice(ui.indexOf('  function updateNotice()'),ui.indexOf("  navigator.serviceWorker.addEventListener('controllerchange'"));
 let appended=0;const context=vm.createContext({registration:{waiting:{}},$:()=>null,document:{body:{append:()=>appended++}},element:()=>({setAttribute(){},append(){},addEventListener(){}})});
 vm.runInContext(notice+';updateNotice();',context);assert.equal(appended,0);
 context.registration.active={state:'activating'};vm.runInContext('updateNotice()',context);assert.equal(appended,0);
 context.registration.active={state:'activated'};vm.runInContext('updateNotice()',context);assert.equal(appended,1);
 context.registration.waiting=context.registration.active;vm.runInContext('updateNotice()',context);assert.equal(appended,1);
}
// The page shows its own notices word for word and replaces browser exceptions with the given sentence.
{
 const ui=fs.readFileSync(require('node:path').join(__dirname,'../assets/js/notebook-pwa.js'),'utf8').replace(/\r\n/g,'\n');
 const start=ui.indexOf('  const notice = '),helpers=ui.slice(start,ui.indexOf('\n  };\n',ui.indexOf('  const plain = ',start))+5);
 const warned=[],context=vm.createContext({console:{warn:e=>warned.push(e)}});vm.runInContext(helpers+';globalThis.notice=notice;globalThis.plain=plain;',context);
 assert.equal(context.plain(context.notice('This file is not available offline.'),'fallback'),'This file is not available offline.');
 assert.equal(context.plain(new TypeError('Failed to fetch'),'Download unavailable.'),'Download unavailable.');assert.equal(warned.length,1);
 assert.equal(context.plain(undefined,'Download unavailable.'),'Download unavailable.');
}
// Outdated saved courses refresh in the background when online (#147); with Data Saver on, a failure,
// or an update still waiting, nothing downloads unasked and a notice explains instead.
(async()=>{
 const ui=fs.readFileSync(require('node:path').join(__dirname,'../assets/js/notebook-pwa.js'),'utf8').replace(/\r\n/g,'\n');
 const code=ui.slice(ui.indexOf('  function outdatedNotice('),ui.indexOf('  function updateNotice()'));
 const run=async({saveData=false,fail=[],waiting=null,onLine=true}={})=>{
  const calls=[],notices=[];
  const context=vm.createContext({busy:false,manager:null,registration:{waiting},root:new URL('https://example.test/notebook/'),URL,
   navigator:{onLine,connection:{saveData}},$:()=>null,render(){},message(){},
   element:(tag,text)=>({tag,text,children:[],setAttribute(){},append(...c){this.children.push(...c);},addEventListener(){}}),
   document:{body:{append:n=>notices.push(n)}},
   request:async(type,id)=>{calls.push(type+(id?':'+id:''));if(type==='STATUS')return {courses:[{id:'a',outdated:true},{id:'b',outdated:true},{id:'c',outdated:false}]};if(fail.includes(id))throw Error('network');return {courses:[]};}});
  vm.runInContext(code+';globalThis.go=refreshOutdated;',context);await context.go();
  return {calls,notices:notices.map(n=>n.children[0].text),busy:context.busy};
 };
 let r=await run();assert.deepEqual(r.calls,['STATUS','UPDATE_COURSE:a','UPDATE_COURSE:b']);assert.deepEqual(r.notices,[]);assert.equal(r.busy,false);
 r=await run({saveData:true});assert.deepEqual(r.calls,['STATUS']);assert.deepEqual(r.notices,['2 offline courses need updating']);
 r=await run({fail:['b']});assert.deepEqual(r.notices,['1 offline course needs updating']);assert.equal(r.busy,false);
 r=await run({waiting:{}});assert.deepEqual(r.calls,[],'with an update waiting, refresh after it is applied');
 r=await run({onLine:false});assert.deepEqual(r.calls,[]);
 console.log('PWA page: outdated saved courses refresh when online; Data Saver, failures and pending updates show a notice or wait.');
})().catch(error=>{console.error(error);process.exitCode=1;});
