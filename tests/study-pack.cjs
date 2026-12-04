require('./escape-context.cjs');
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root='paths/financial-foundations/';
// Lessons, glossary, sources and practice content come from the shared course data, as the handbook page loads them.
const data=require('./finance-data.cjs').financeData(),{FINANCE_COURSE}=data;
const source=fs.readFileSync(root+'runtime/course-data.js','utf8')+'\n'+fs.readFileSync('content/courses/financial-foundations.js','utf8');
const MAIN=FINANCE_COURSE.lessons.filter(l=>!['start','foundation-explainers'].includes(l.stage));
assert.equal(FINANCE_COURSE.lessons.filter(l=>l.stage==='foundation-explainers').length,14);assert.ok(MAIN.length>=19);assert.equal(data.EXERCISES.modules.length,6);assert.ok(data.EXERCISES.revision.length>=7);
const expected={'integrated-numeric':765.2,'foundations-numeric':2000000*97.4/100+12000,'control-numeric':-4000000*(101.05-101.2)/100,'hierarchy-numeric':12+3-2+.8-.2+1.5-.6,'prudence-numeric':Math.max(0,998-.5*996-.5*990),'working-numeric':-5000+8000,'revision-price-units':6000000*(99.65-99.8)/100,'revision-bridge':2500000-12000-7000+9000,'control-vol-numeric':[[3000,1.5],[6000,.6],[10000,.1],[6000,-.2],[3000,-.8]].reduce((s,[vega,gap])=>s+vega*gap,0),'working-late-amendment-numeric':12000000*(99.10-99.30)/100+2000000*(99.30-99.00)/100,'working-explain-numeric':-116800-(-25000*5+0.5*40*25+3000+8000-2000),'control-cva-numeric':0.6*(10e6*.02*.97+8e6*.02*.94+4e6*.02*.91),'foundations-accrued-numeric':Math.round(2000000*.04*61/360*100)/100,'control-curve-numeric':[[2000,.5],[-20000,1.5],[21000,1.5],[-4000,.5]].reduce((s,[pv01,gap])=>s+Math.abs(pv01*gap),0)};
for(const m of data.EXERCISES.modules){assert.ok(m.tasks.length>=4);assert.deepEqual([...new Set(m.tasks.map(t=>t.type))].sort(),['diagnose','explain','numeric','scenario'],m.id);for(const id of m.lessonIds)assert.ok(MAIN.some(l=>l.id===id),m.id+': lesson '+id);}
for(const t of data.EXERCISES.modules.flatMap(m=>m.tasks).concat(data.EXERCISES.revision)){assert.ok(t.prompt&&t.answer&&t.reasoning&&t.rubric.length>=2);if(t.numericAnswer!==undefined)assert.ok(expected[t.id]!==undefined&&Math.abs(t.numericAnswer-expected[t.id])<0.001,t.id);}
const evidence=MAIN.flatMap(l=>l.sections).filter(s=>s.evidence);assert.equal(evidence.length,7);for(const s of evidence)for(const c of s.evidence)assert.ok(c.url.startsWith('https://')&&c.paragraph&&c.checked&&c.status,s.title);
assert.equal(MAIN.find(l=>l.id==='day-one-pnl-and-valuation-movements').quiz.correct,1);assert.ok(MAIN.find(l=>l.id==='day-one-pnl-and-valuation-movements').sections[0].paragraphs.some(p=>p.includes('bank pays 100')));
assert.equal(data.LAB_GUIDES.length,Object.keys(data.LABS).length);for(const g of data.LAB_GUIDES)assert.ok(data.LABS[g.id]&&g.prompt&&g.answer);
assert.equal(data.CASE_STEPS.length,6);assert.equal(data.PRACTICE_ROWS.length,6);
for(const file of ['sample-positions.csv','answers.md'])assert.equal(fs.readFileSync('practice/'+file,'utf8'),fs.readFileSync(root+'practice/'+file,'utf8'));
const nodes=new Map();const node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',value:'',addEventListener(type,fn){this[type]=fn;}});return nodes.get(id);};
vm.runInNewContext(source+'\n'+fs.readFileSync(root+'runtime/diagrams.js','utf8')+'\n'+fs.readFileSync(root+'runtime/handbook.js','utf8'),{document:{getElementById:node},window:{print(){}}});
const pack=node('book').innerHTML,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Every lesson, checkpoint, glossary term, source edition and concept map is in the printed pack.
for(const l of FINANCE_COURSE.lessons){assert.ok(pack.includes(esc(l.title)),l.id);if(l.quiz)assert.ok(pack.includes(esc(l.quiz.question))&&pack.includes(esc(l.quiz.explanation)),l.id);if(l.exercise)assert.ok(pack.includes(esc(l.exercise.solution)),l.id);
 for(const s of l.sections){for(const p of s.paragraphs)assert.ok(pack.includes(esc(p)),l.id+': '+p.slice(0,40));if(s.example)assert.ok(pack.includes(esc(s.example)),l.id+': '+s.title);}}
for(const g of FINANCE_COURSE.glossary.terms)assert.ok(pack.includes(esc(g.definition)),g.term);for(const s of FINANCE_COURSE.sources)assert.ok(pack.includes(esc(s.edition)),s.title);
assert.equal((pack.match(/class="concept-diagram finance-concept-diagram"/g)||[]).length,FINANCE_COURSE.lessons.filter(l=>l.diagram).length);for(const id of ['introductions','foundations','main-lessons','labs','case','population','practice','reference','answers','sources','visual-stories','trade-journey'])assert.ok(pack.includes('id="'+id+'"'),id);
for(const g of data.LAB_GUIDES)assert.ok(pack.includes(g.id==='pv'?'Discounting':data.LABS[g.id].name));
for(const r of data.PRACTICE_ROWS)assert.ok(pack.includes(r.TradeId));for(const s of data.TRADE_JOURNEY)assert.ok(pack.includes(s.answer),s.id);
assert.ok(pack.indexOf('id="answers"')>pack.indexOf('id="practice"'));
const events={};const ctx={document:{addEventListener:(type,fn)=>events[type]=fn,getElementById:node},state:{study:{}},readLessons:()=>[MAIN[0].id],esc:s=>String(s),save(){},render(){}};
vm.runInNewContext(source+'\n'+fs.readFileSync(root+'runtime/study.js','utf8'),ctx);
let html=vm.runInNewContext("practiceView('foundations')",ctx);assert.ok(html.includes('data-check-exercise'));
node('number-foundations-foundations-numeric').value='1960000';events.click({target:{closest:()=>({dataset:{checkExercise:'foundations|foundations-numeric'}})}});assert.ok(node('number-feedback-foundations-foundations-numeric').textContent.startsWith('The number matches'));
node('number-foundations-foundations-numeric').value='';events.click({target:{closest:()=>({dataset:{checkExercise:'foundations|foundations-numeric'}})}});assert.equal(node('number-feedback-foundations-foundations-numeric').textContent,'Enter a number first.');
events.click({target:{closest:()=>({dataset:{studyStatus:'foundations|practised'}})}});events.click({target:{closest:()=>({dataset:{studyStatus:'foundations|checked'}})}});assert.equal(ctx.state.study.foundations.checked,true);events.click({target:{closest:()=>({dataset:{studyStatus:'foundations|practised'}})}});assert.equal(ctx.state.study.foundations.checked,false);
console.log('PASS: reviewed content coverage, exercise calculations, complete study pack, numeric feedback and practice/self-check tracking.');
