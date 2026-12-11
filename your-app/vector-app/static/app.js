// 画面の部品を、HTMLのidで取り出しておく。
console.log('app.js読み込みOK');
const form = document.getElementById('question-form');
const questionInput = document.getElementById('question');
const button = document.getElementById('send-button');
const statusText = document.getElementById('status');
const answerArea = document.getElementById('answer');
const sourcesList = document.getElementById('sources');
const copyButton = document.getElementById('copy-button');
const copyStatus = document.getElementById('copy-status');


// LLMに渡した資料を一覧で表示する。
function showSources(sources) {
  sourcesList.replaceChildren(); // 前回の表示を消す
  for (const source of sources) {
    const item = document.createElement('li');

    const title = document.createElement('strong');
    title.textContent = '[資料' + source.id + '] ' + source.title + ' / ' + source.heading;

    const body = document.createElement('p');
    body.textContent = source.body;

    const note = document.createElement('small');
    // 類似度は1に近いほど、質問と意味が近い。小数第3位まで表示する。
    note.textContent = '原本: data/' + source.source + ' の' + source.slide + '枚目 / 類似度: ' + source.score.toFixed(3);

    item.appendChild(title);
    item.appendChild(body);
    item.appendChild(note);
    sourcesList.appendChild(item);
  }
}

// 「質問する」ボタンを押したときの処理。
async function askQuestion(event) {
  event.preventDefault(); // フォーム送信でページが再読み込みされるのを止める

  const question = questionInput.value.trim();
  if (question === '') {
    statusText.textContent = '質問を入力してください。';
    return;
  }

  // 前回の結果を消し、ボタンを押せないようにする。
  button.disabled = true;
  statusText.textContent = '調べています…';
  answerArea.textContent = '';
  showSources([]);
  copyButton.disabled = true;
  copyStatus.textContent = '';

  try {
    // サーバーに質問を送る。
    const response = await fetch('/api/ask', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({question: question})
    });
    const data = await response.json();

    if (!response.ok) {
      // サーバーが返したエラーの説明を表示する。
      let message = '入力内容を確認してください。';
      if (typeof data.detail === 'string') {
        message = data.detail;
      }
      throw new Error(message);
    }

    // textContentを使い、LLMの出力をHTMLとして実行しない。
    answerArea.textContent = data.answer;
    showSources(data.sources);
    copyButton.disabled = false;
    console.log('コピー可能:', copyButton.disabled);
    statusText.textContent = '完了（入力' + data.input_tokens + 'トークン・出力' + data.output_tokens + 'トークン）';
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

form.addEventListener('submit', askQuestion);


// 「回答をコピー」ボタンを押したときの処理。
async function copyAnswer() {
  try {
    // 回答欄に表示されている文章をコピーする。
    await navigator.clipboard.writeText(answerArea.textContent);

    copyStatus.textContent = '回答をコピーしました。';
  } catch (error) {
    copyStatus.textContent = 'コピーできませんでした。';
  }
}

// コピーするボタンにクリック処理を登録する。
copyButton.addEventListener('click', copyAnswer);