## READMEの雛形（前半）

<style scoped>pre { font-size: 18px; }</style>

```markdown
# アプリ名
食材保存お助けAI
## このアプリは何か
食品の保存方法や食材の取り扱いに困っている人を対象とし、食品保存に関する資料をもとに、解凍方法や賞味期限・消費期限の違いなど、日常で生じる疑問に回答。

## 使い方
質問の例を3つと、どんな答えが返るかを書く。

## 起動手順
1. ターミナルで `export OPENAI_API_KEY=sk-********`（キーはファイルに書かない）
2. `cd your-app/keyword-app`
3. `python init_db.py`（keyword-app・vector-appのとき。資料を変えたら毎回）
4. `python main.py` を実行し、「ポート」タブから8001番を開く

## 出発点にした sample-app と狙ったレベル
keyword-app（`your-app/keyword-app/` を書き換えた）。レベル1（→ 2を目指す）
```

---

## READMEの雛形（後半）

<style scoped>pre { font-size: 19px; }</style>

```markdown
## 変えた場所
| ファイル | 変えたこと | 理由 |
|vector-app/static/index.html|14 15 17行アプリのタイトル画面とその説明文を変更した|スライドの作業3をするため|
| vector-app/static/index.html| 「回答をコピー」ボタンと、コピー結果を表示するための copy-status を追加した。 | 回答を画面上からコピーできるようにし、コピーできたかどうかを表示するため。 |
| vector-app/static/app.js| コピー用ボタンとメッセージ表示欄を取得する処理を追加した。また、回答取得後にコピーを有効にする処理と、クリック時に回答をクリップボードへコピーする処理を追加した。 | LLMの回答を簡単にコピーできるようにするため。回答がないときはコピーできないようにするため。 |
| ファイル | 変えたこと | 理由 |

## 評価と限界
評価用質問10問の結果（第8回の evaluation.md と同じ形）。
できないこと、公開しない理由。

## 資料の出典（keyword-app・vector-appの場合）
入手方法と利用許可。

## 調べて入れたこと（さらに発展の場合）
何を調べ、どこに入れたか。
```
