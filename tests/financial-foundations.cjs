const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
process.chdir(path.resolve(__dirname,'..'));
const C=require('../paths/financial-foundations/runtime/calculations.js');
let checks=0;
function near(actual,expected){assert.ok(Math.abs(actual-expected)<0.00001,`${actual} != ${expected}`);checks++;}
near(C.bond(10000000,98.5,40000).dirty,9890000);
near(C.bond(-10000000,100.8,-20000).dirty,-10100000);
near(C.ipv(20000000,99.8,99.65,25000).diff,-30000);
near(C.ipv(-10000000,101,100.8,15000).diff,20000);
assert.equal(C.ipv(5000000,98,97.5,25000).breach,false);checks++;
assert.equal(C.ipv(20000000,100,100.2,40000).breach,false);checks++;
assert.equal(C.ipv(5000000,98,97.5,25000,false).status,'Unverified source');checks++;
// Input IPV (#177): each tenor's gap × its own PV01; net offsets, gross does not, and tolerances apply per tenor.
const book=C.curve([{pv01:2000,gap:.5,tol:.5},{pv01:-20000,gap:1.5,tol:.5},{pv01:21000,gap:1.5,tol:.75},{pv01:-4000,gap:.5,tol:1.5}]);
near(book.net,500);near(book.gross,64500);assert.deepEqual(book.rows.map(r=>r.breach),[false,true,true,false]);checks++;
const parallel=C.curve([2000,-20000,21000,-4000].map((pv01,i)=>({pv01,gap:1.5,tol:[.5,.5,.75,1.5][i]})));
near(parallel.net,-1500);near(parallel.gross,70500);assert.equal(parallel.breaches,3);checks++;
assert.equal(C.curve([{pv01:1000,gap:-.75,tol:.75}]).breaches,0,'A gap equal to the tolerance is not a breach');checks++;
// CVA (#183): three buckets of exposure × default probability × discount factor, times loss given default.
near(C.cva([10,8,4],2,60,[.97,.94,.91]).cva*1e6,250320);near(C.cva([10,8,4],2,60,[.97,.94,.91],80).cva*1e6,50064);near(C.cva([10,8,4],4,60,[.97,.94,.91]).cva*1e6,500640);
near(C.pv(1000000,5,5),783526.1664684589);
near(C.pv(1000000,0,50),1000000);
near(C.pv(1000000,5,0),1000000);
const bridge=C.bridge(10200000,200000,500000,200000);
near(bridge.fv,10000000);near(bridge.increment,300000);near(bridge.prudent,9700000);
near(C.bridge(10200000,200000,500000,0).increment,500000);
near(C.bridge(10200000,200000,100000,200000).increment,0);
assert.throws(()=>C.bridge(1000,10,30,20));checks++;
assert.equal(C.fvh(true,false),'Level 1');assert.equal(C.fvh(false,false),'Level 2');assert.equal(C.fvh(false,true),'Level 3');checks+=3;
const long=C.uncertainty(100,.2,10000000,'long'),short=C.uncertainty(100,.2,10000000,'short');
near(long.price,99.7436896869);near(short.price,100.2563103131);near(long.deduction,short.deduction);near(C.uncertainty(100,0,10000000,'long').deduction,0);
const cap=C.capital(1000000000,3000000,10000000000);near(cap.afterPct,9.97);near(cap.changeBp,3);
// Lessons, sources and glossary live in path.json and glossary.json, like every other course.
const course=require('../scripts/manifest.cjs').readPaths().find(p=>p.id==='financial-foundations');
const MAIN=course.lessons.filter(l=>!['start','foundation-explainers'].includes(l.stage)),STARTER=course.lessons.filter(l=>l.stage==='start');
assert.ok(MAIN.length>=19);checks++;
// Titles carry their position and lessons cite each other by number; scripts/number-finance-lessons.cjs keeps both in step.
assert.deepEqual(require('../scripts/number-finance-lessons.cjs').problems(course),[],'Run node scripts/number-finance-lessons.cjs --write');checks++;
const sourceUrls=new Set(course.sources.map(x=>x.url));
for(const l of MAIN){const titles=l.sections.map(s=>s.title);for(const t of ['The concept','Go deeper','Data & systems','Common trap'])assert.ok(titles.includes(t),l.id+': '+t);assert.ok(l.sections[0].paragraphs.length>=4,l.id);assert.ok(l.sections.some(s=>s.example),l.id);
 assert.ok(l.quiz.explanation&&l.quiz.correct>=0&&l.quiz.correct<l.quiz.options.length);assert.ok(l.references.length);for(const r of l.references)assert.ok(sourceUrls.has(r.url),l.id+': '+r.url);checks++;}
for(const s of course.sources)assert.ok(s.edition&&s.checked&&s.access&&s.changeTrigger,s.title);
for(const file of ['index.html','handbook.html','assets/css/styles.css','paths/financial-foundations/runtime/calculations.js','paths/financial-foundations/runtime/app.js','paths/financial-foundations/runtime/course-data.js','content/courses/financial-foundations.js','practice/sample-positions.csv','practice/answers.md','README.md'])assert.ok(fs.existsSync(file),file);
for(const file of ['index.html','handbook.html']){const html=fs.readFileSync(file,'utf8');for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){const ref=m[1].split(/[?#]/)[0];if(/^(https?:|data:|\$)/.test(ref)||ref.includes('${'))continue;assert.ok(fs.existsSync(ref),`${file}: ${ref}`);checks++;}}
const words=JSON.stringify(MAIN).split(/\s+/).length;
console.log(`PASS: ${checks} arithmetic/content/link checks; ${MAIN.length} main lessons; ${course.glossary.terms.length} glossary terms; approximately ${words} lesson-data words.`);

assert.equal(STARTER.length,6);
for(const l of STARTER){assert.ok(l.sections[0].paragraphs.length>=4,l.id);assert.ok(l.quiz.options[l.quiz.correct]);assert.ok(l.quiz.explanation&&l.sections.some(s=>s.title==='Connect it to work'),l.id);}
for(const term of ['Trade','Position','Book','Desk','Counterparty','Settlement'])assert.ok(course.glossary.terms.some(g=>g.term===term),term);
console.log('PASS: 6 introductory lessons with valid checkpoints and essential beginner terms.');

const app=fs.readFileSync('paths/financial-foundations/runtime/app.js','utf8');
const validation=app.split('\n').find(line=>line.startsWith('function validateState'));
const validate=vm.runInNewContext(validation+';validateState');
// The studio keeps only practice status; fields the old reader saved are dropped.
const restored=validate({done:[1],answers:{1:0},starterDone:[2],study:{foundations:{practised:true,checked:true},revision:{practised:false,checked:true},unknown:{practised:true}}});
assert.deepEqual(Object.keys(restored),['study']);assert.equal(restored.study.foundations.checked,true);assert.equal(restored.study.revision.checked,false);assert.ok(!restored.study.unknown);
for(const bad of [null,[],'x'])assert.throws(()=>validate(bad));
console.log('PASS: studio progress keeps only valid practice status.');

// Exercise the actual lab renderer with its real field contract, including sd=0.
const labs=require('./finance-data.cjs').financeData().LABS;
const labSource=app.slice(app.indexOf('const row='),app.indexOf('function caseView'));
function renderUncertainty(sd,side){
  const nodes={lab:{dataset:{key:'uncertainty'}},result:{},experiment:{},side:{value:side}};
  for(const [id,,value] of labs.uncertainty.fields)nodes[id]={value:String(id==='sd'?sd:value),setAttribute(){}};
  const render=vm.runInNewContext(labSource+';updateLab',{
    $:selector=>nodes[selector.slice(1)],LABS:labs,Calc:C,
    num:(value,digits=2)=>Number(value).toFixed(digits),money:value=>'$'+value.toFixed(2),esc:String
  });
  render();return {html:nodes.result.innerHTML,experiment:nodes.experiment.textContent};
}
for(const side of ['long','short']){
  const zero=renderUncertainty(0,side);
  assert.match(zero.html,/Deterministic price/);
  assert.match(zero.html,/100% at this price, none strictly above or below/);
  assert.match(zero.html,/no uncertainty deduction/);
  assert.doesNotMatch(zero.html,/90%|percentile/);
  assert.match(zero.experiment,/Increase the standard deviation above zero/);
  const numeric=C.uncertainty(100,0,10000000,side);
  near(numeric.price,100);near(numeric.low,100);near(numeric.high,100);near(numeric.deduction,0);
  const positive=renderUncertainty(.2,side);
  assert.match(positive.html,new RegExp(side==='long'?'10th percentile':'90th percentile'));
  assert.match(positive.html,new RegExp(side==='long'?'90% of this assumed distribution lies above':'90% of this assumed distribution lies below'));
  assert.doesNotMatch(positive.html,/Deterministic price/);
}
console.log('PASS: uncertainty lab rendering for zero and positive spread, long and short.');
