(function (root) {
  'use strict';
  const S = root.NotebookScenes,
    e = S.escape;
  const node = (s, id) => s.nodes.find(n => n.id === id) || { label: '', detail: '', tone: 'neutral' };
  const status = n => `<p class="pattern-status tone-${e(n.tone)}">${e(n.detail)}</p>`;
  const header = (title, detail) =>
    `<div class="pattern-caption"><strong>${e(title)}</strong><span>${e(detail)}</span></div>`;
  const action = label =>
    `<button type="button" class="quiet pattern-action" data-scene-next>${e(label)} <span class="ui-arrow" aria-hidden="true"></span></button>`;
  const slip = (name, minutes) =>
    `<li data-motion-node="pattern-record-${name}" class="pattern-record"><strong>${name}</strong><span>${minutes} min</span></li>`;
  S.register('strategy', (s, m) => {
    const byMinutes = m.scenarioIndex === 1,
      done = m.index === 2;
    return `<div class="scene-patterns">${header('One workflow. Exchange the policy.', byMinutes ? 'Ranking rule: minutes ascending' : 'Ranking rule: title ascending')}<div class="pattern-policy"><code>arrange(rows, key)</code><span aria-hidden="true">←</span><code class="pattern-plug">key = ${byMinutes ? 'minutes' : 'title'}</code></div><div class="pattern-records"><section><h4>Original records</h4><ol><li><strong>API</strong><span>40 min</span></li><li><strong>SQL</strong><span>10 min</span></li></ol><small>Kept in the original order.</small></section><section><h4>${done ? 'New result' : 'Awaiting result'}</h4><ol>${done ? (byMinutes ? slip('SQL', 10) + slip('API', 40) : slip('API', 40) + slip('SQL', 10)) : '<li>Ordering has not returned yet.</li>'}</ol><small>${done ? 'A new ordered list is returned.' : 'The selected policy determines the comparison key.'}</small></section></div><div class="pattern-output">${s.nodes.map(n => `<p><b>${e(n.label)}:</b> ${e(n.detail)}</p>`).join('')}</div>${action(done ? 'Sequence complete' : m.index === 0 ? 'Evaluate the keys' : 'Return the ordering')}</div>`;
  });
  S.register('adapter', (s, m) => {
    const consumer = node(s, '0'),
      adapter = node(s, '1'),
      legacy = node(s, '2'),
      bad = m.scenarioIndex === 1;
    return `<div class="scene-patterns">${header('A boundary between two contracts', 'The adapter translates units and preserves failure meaning.')}<div class="pattern-converter"><section class="pattern-instrument"><h4>Legacy timer</h4><div class="pattern-dial ${bad ? 'is-invalid' : ''}" data-motion-node="legacy-seconds"><strong>${bad ? '−1' : '125'}</strong><span>seconds</span></div>${status(legacy)}</section><section class="pattern-socket"><code>MinutesAdapter</code><div class="pattern-connector" aria-hidden="true">${bad && m.index > 0 ? '×' : '→'}</div><p>${e(adapter.detail)}</p></section><section class="pattern-instrument"><h4>Notebook expects minutes</h4><output data-motion-node="adapter-minutes" class="pattern-display ${consumer.tone === 'warning' ? 'is-invalid' : ''}">${m.index < 2 ? 'Waiting…' : bad ? 'ValueError' : '2 min'}</output>${status(consumer)}</section></div>${action(m.index === 0 ? 'Validate the source' : m.index === 1 ? 'Return or propagate' : 'Sequence complete')}</div>`;
  });
  S.register('decorator', (s, m) => {
    const caller = node(s, '0'),
      wrapper = node(s, '1'),
      formatter = node(s, '2');
    return `<div class="scene-patterns">${header('A wrapper around a formatter', 'Follow the call inward, then the result or exception outward.')}<div class="pattern-call-stack"><div class="pattern-stack-rung"><code>caller(titles)</code>${status(caller)}</div><div class="pattern-stack-rung pattern-wrapper"><div class="pattern-stack-label"><strong>Measured wrapper</strong><code>${e(m.index === 2 ? wrapper.detail : 'sizes = []')}</code></div><div class="pattern-stack-rung pattern-inner" data-motion-node="formatter"><strong>Formatter</strong>${status(formatter)}<div class="pattern-format-output" data-motion-node="formatter-output">${m.index === 0 ? '<span>Awaiting delegation</span>' : m.scenarioIndex === 1 ? '<output>ValueError</output>' : '<output>A,BC</output>'}</div></div><p>${e(wrapper.detail)}</p></div></div><p class="pattern-return ${m.scenarioIndex === 1 && m.index > 0 ? 'is-invalid' : ''}">${m.index === 0 ? 'Call enters the wrapper' : m.index === 1 ? 'Delegate once to the wrapped formatter' : e(caller.detail)}</p>${action(m.index === 0 ? 'Delegate to the formatter' : m.index === 1 ? 'Unwind the call' : 'Sequence complete')}</div>`;
  });
  S.register('observer', (s, m) => {
    const publisher = node(s, '0'),
      badge = node(s, '1'),
      counter = node(s, '2'),
      failed = m.scenarioIndex === 1;
    return `<div class="scene-patterns">${header('One event, ordered subscribers', 'This synchronous publisher stops when a callback raises.')}<div class="pattern-event"><span class="pattern-envelope" aria-hidden="true">✉</span><code>lesson-completed</code>${status(publisher)}</div><ol class="pattern-subscribers"><li><span class="pattern-delivery-order">1</span><div class="pattern-medal ${m.index > 0 && !failed ? 'is-earned' : ''}" data-motion-node="observer-badge" aria-hidden="true">★</div><strong>Badge callback</strong>${status(badge)}</li><li><span class="pattern-delivery-order">2</span><div class="pattern-counter" data-motion-node="observer-counter"><span>Callback invocations</span><output>${m.index === 2 && !failed ? '1' : '0'}</output></div><strong>Counter callback</strong>${status(counter)}</li></ol>${failed && m.index === 2 ? '<p class="pattern-return is-invalid">Publication stops at the exception. The second callback is skipped.</p>' : ''}${action(m.index === 0 ? 'Publish to the first subscriber' : m.index === 1 ? 'Continue publication' : 'Sequence complete')}</div>`;
  });
})(globalThis);
