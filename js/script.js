

const API_CONFIG = {
  apiKey: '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',
  apiUrl: 'https://openrouter.ai/api/v1/chat/completions'
};

// ════════════════════════════════════════════════════════════════════════════════
// CORE FUNCTIONS
// ════════════════════════════════════════════════════════════════════════════════

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', (i === 0 && tab === 'enhance') || (i === 1 && tab === 'translate'));
  });
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + tab).classList.add('active');
}

function selectChip(el) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('enh-output-label').textContent = el.dataset.style;
}

function swapLangs() {
  const src = document.getElementById('src-lang');
  const tgt = document.getElementById('tgt-lang');
  if (src.value === 'Auto-detect') return;
  const sv = src.value, tv = tgt.value;
  for (let o of src.options) {
    if (o.value === tv) {
      src.value = tv;
      break;
    }
  }
  tgt.value = sv;
  const inp = document.getElementById('trans-input');
  const out = document.getElementById('trans-output');
  if (!out.classList.contains('empty') && out.textContent.trim()) {
    const tmp = inp.value;
    inp.value = out.textContent.trim();
    out.textContent = tmp;
    if (!out.textContent) {
      out.classList.add('empty');
      out.textContent = 'The rendered translation shall appear here…';
    } else {
      out.classList.remove('empty');
    }
    updateCharCount(inp, 'trans-char-count');
  }
}

function updateCharCount(el, id) {
  document.getElementById(id).textContent = el.value.length + ' chars';
}

function clearPanel(tab) {
  if (tab === 'translate') {
    document.getElementById('trans-input').value = '';
    document.getElementById('trans-char-count').textContent = '0 chars';
    setOutput('trans-output', '', 'The rendered translation shall appear here…');
    document.getElementById('trans-error').classList.remove('show');
  } else {
    document.getElementById('enh-input').value = '';
    document.getElementById('enh-char-count').textContent = '0 chars';
    setOutput('enh-output', '', 'The refined passage shall appear here…');
    document.getElementById('enh-error').classList.remove('show');
  }
}

function setOutput(id, text, emptyMsg) {
  const el = document.getElementById(id);
  if (!text) {
    el.classList.add('empty');
    el.innerHTML = emptyMsg;
  } else {
    el.classList.remove('empty');
    el.textContent = text;
  }
}

function copyOutput(id) {
  const el = document.getElementById(id);
  if (el.classList.contains('empty')) return;
  navigator.clipboard.writeText(el.textContent).then(() => {
    const btn = el.closest('.editor-box').querySelector('.copy-btn');
    btn.textContent = 'Copied';
    setTimeout(() => btn.textContent = 'Copy', 1600);
  });
}

// ════════════════════════════════════════════════════════════════════════════════
// API FUNCTIONS
// ════════════════════════════════════════════════════════════════════════════════

async function streamClaude(prompt, outputId, btnId, errorId, btnLabel) {
  // Validate API key
  if (!API_CONFIG.apiKey) {
    const errEl = document.getElementById(errorId);
    errEl.textContent = 'API key missing';
    errEl.classList.add('show');
    return;
  }

  const outEl = document.getElementById(outputId);
  const btn = document.getElementById(btnId);
  const errEl = document.getElementById(errorId);
  errEl.classList.remove('show');
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Composing…';
  outEl.classList.remove('empty');
  outEl.innerHTML = '<span class="cursor"></span>';

  try {
    const res = await fetch(API_CONFIG.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_CONFIG.apiKey}`,
        'HTTP-Referer': 'https://anvaya.local',
        'X-Title': 'Anvaya'
      },
      body: JSON.stringify({
        model: 'nvidia/nemotron-3-super-120b-a12b:free',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1000
      })
    });

    if (!res.ok) {
      const e = await res.json();
      throw new Error(e.error?.message || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const text = data.choices?.[0]?.message?.content || '';

    if (!text) throw new Error('No response received.');
    outEl.textContent = text;

  } catch (err) {
    outEl.classList.add('empty');
    outEl.textContent = '';
    errEl.textContent = err.message || 'Something went wrong. Please try again.';
    errEl.classList.add('show');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span>' + btnLabel + '</span>';
  }
}

function runTranslate() {
  const input = document.getElementById('trans-input').value.trim();
  if (!input) return;
  const src = document.getElementById('src-lang').value;
  const tgt = document.getElementById('tgt-lang').value;
  const srcLabel = src === 'Auto-detect' ? 'the source language (auto-detect)' : src;
  const prompt = `Translate the following text from ${srcLabel} to ${tgt}. Return ONLY the translated text, no explanations.\n\n${input}`;
  document.getElementById('trans-out-label').textContent = tgt;
  streamClaude(prompt, 'trans-output', 'trans-btn', 'trans-error', 'Translate');
}

function runEnhance() {
  const input = document.getElementById('enh-input').value.trim();
  if (!input) return;
  const style = document.querySelector('.chip.active')?.dataset.style || 'Fix Grammar & Spelling';
  const map = {
    'Fix Grammar & Spelling': `Fix all grammar, spelling, and punctuation. Keep meaning and tone identical. Return only the corrected text.\n\n${input}`,
    'Professional & Formal': `Rewrite in a professional, formal tone for business communication. Return only the rewritten text.\n\n${input}`,
    'Casual & Friendly': `Rewrite in a casual, warm, friendly tone. Return only the rewritten text.\n\n${input}`,
    'Concise & Punchy': `Rewrite to be concise and punchy — remove all fluff. Return only the rewritten text.\n\n${input}`,
    'Detailed & Elaborate': `Expand with more detail, context, and depth. Return only the rewritten text.\n\n${input}`,
    'Creative & Expressive': `Rewrite in a creative, expressive, vivid style. Return only the rewritten text.\n\n${input}`,
    'Empathetic & Personal': `Rewrite with warm, empathetic, personal tone as if to a close friend. Return only the rewritten text.\n\n${input}`,
    'Academic & Scholarly': `Rewrite in formal academic style for scholarly writing. Return only the rewritten text.\n\n${input}`,
    'Simple & Easy to Read': `Rewrite using simple, clear language anyone can understand. Return only the rewritten text.\n\n${input}`,
  };
  streamClaude(map[style], 'enh-output', 'enh-btn', 'enh-error', 'Refine');
}

// ════════════════════════════════════════════════════════════════════════════════
// KEYBOARD SHORTCUTS
// ════════════════════════════════════════════════════════════════════════════════

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    if (document.getElementById('panel-enhance').classList.contains('active')) {
      runEnhance();
    } else {
      runTranslate();
    }
  }
});
