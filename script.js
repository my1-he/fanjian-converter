// 创建转换器
const s2t = OpenCC.Converter({ from: 'cn', to: 'tw' });  // 简体 → 繁体（台湾）
const t2s = OpenCC.Converter({ from: 'tw', to: 'cn' });  // 繁体 → 简体

const inputEl = document.getElementById('input');
const outputEl = document.getElementById('output');
const directionRadios = document.querySelectorAll('input[name="direction"]');
const clearBtn = document.getElementById('clear-btn');
const copyBtn = document.getElementById('copy-btn');
const inputLabel = document.getElementById('input-label');
const outputLabel = document.getElementById('output-label');

function getConverter() {
  const direction = document.querySelector('input[name="direction"]:checked').value;
  return direction === 's2t' ? s2t : t2s;
}

function convert() {
  const text = inputEl.value.trim();
  if (!text) {
    outputEl.value = '';
    return;
  }
  const converter = getConverter();
  outputEl.value = converter(text);
}

function updateLabels() {
  const direction = document.querySelector('input[name="direction"]:checked').value;
  if (direction === 's2t') {
    inputLabel.textContent = '输入简体中文';
    outputLabel.textContent = '转换结果（繁体）';
    outputEl.placeholder = '转换结果将显示在此...';
  } else {
    inputLabel.textContent = '输入繁体中文';
    outputLabel.textContent = '转换结果（简体）';
    outputEl.placeholder = '转换结果将显示在此...';
  }
}

// 输入时实时转换
inputEl.addEventListener('input', convert);

// 切换方向时重新转换并更新标签
directionRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    updateLabels();
    convert();
  });
});

// 清空
clearBtn.addEventListener('click', () => {
  inputEl.value = '';
  outputEl.value = '';
  inputEl.focus();
});

// 复制结果
copyBtn.addEventListener('click', async () => {
  const text = outputEl.value;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = '已复制！';
    copyBtn.classList.add('copied');
    setTimeout(() => {
      copyBtn.textContent = '复制结果';
      copyBtn.classList.remove('copied');
    }, 1500);
  } catch (err) {
    alert('复制失败，请手动选择复制');
  }
});

// 初始化
updateLabels();
