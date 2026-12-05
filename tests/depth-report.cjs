// Depth report (#152): the script measures every ready lesson, and the lessons expanded in the depth pass keep a
// worked example and at least 150 words of explanation.
const assert=require('node:assert/strict'),{lessons,summary}=require('../scripts/depth-report.cjs');
const rows=lessons(),s=summary(rows);
assert.ok(rows.length>0&&rows.every(r=>Number.isInteger(r.words)&&typeof r.worked==='boolean'),'Every lesson is measured');
assert.equal(s.lessons,rows.length);assert.equal(s.withoutWorkedExample,rows.filter(r=>!r.worked).length);assert.ok(s.p10<=s.median&&s.median<=s.p90);
const expanded=['data-structures-algorithms/stacks-queues','cloud-infrastructure/dependencies','data-structures-algorithms/maps','messaging-events/launch-review','networking-web/protocol-evolution','full-stack-journey/response-validation','cloud-infrastructure/launch-review','full-stack-journey/parameters','testing-debugging/debug-report','data-structures-algorithms/heaps','networking-web/request-journey','networking-web/certificates','testing-debugging/failures','testing-debugging/fixtures','testing-debugging/contracts-adapters'];
for(const id of expanded){const r=rows.find(x=>x.course+'/'+x.lesson===id);assert.ok(r,id);assert.ok(r.worked,id+' has a worked example');assert.ok(r.words>=150,id+' has at least 150 words of explanation ('+r.words+')');}
// Courses rewritten to the depth standard (#275, #276, #278, #279, #280, #281, #282, #283, #284): every lesson keeps a worked example and at least 700 words.
const deep={python:27,'sql-server':28,'data-structures-algorithms':25,'design-patterns':28,'ai-agents':28,dotnet:26,'system-design':28,'agent-harnesses':24,react:26};
for(const [course,count] of Object.entries(deep)){const own=rows.filter(r=>r.course===course);assert.ok(own.length>=count,course+' lessons are measured');
 for(const r of own){assert.ok(r.worked,course+'/'+r.lesson+' has a worked example');assert.ok(r.words>=700,course+'/'+r.lesson+' has at least 700 words of explanation ('+r.words+')');}}
// Python Problem Solving (#277): each challenge teaches its pattern with a worked related problem, a realistic case and
// failure modes before the exercise. These lessons pair teaching with practice, so the floor is 500 words.
const practice=rows.filter(r=>r.course==='python-problem-solving');assert.ok(practice.length>=37,'python-problem-solving lessons are measured');
for(const r of practice){assert.ok(r.worked,'python-problem-solving/'+r.lesson+' has a worked example');assert.ok(r.words>=500,'python-problem-solving/'+r.lesson+' has at least 500 words of explanation ('+r.words+')');}
console.log('Depth report: '+s.lessons+' lessons measured; '+expanded.length+' expanded lessons keep a worked example and 150+ words; Python, SQL Server, DSA, Design Patterns, AI Agents, C#, System Design, Agent Harnesses and JavaScript, TypeScript and React lessons keep 700+ words; problem-solving lessons keep 500+.');
