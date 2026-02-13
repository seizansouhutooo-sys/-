# じんせいシミュレーション

## ローカルでテストプレイする

### 1) ターミナルから起動
```bash
cd /path/to/this/repo
python3 -m http.server 8000 --directory .
```
ブラウザで `http://localhost:8000/index.html` を開きます。

### 2) Mac で 1 クリック起動（ブラウザ自動オープン）
このリポジトリ直下にある `start_game.command` を使うと、
- リポジトリの場所を自動判定
- 空いているポートでサーバー起動（8000 が使用中なら 8001, 8002...）
- ブラウザを自動で開く

#### 使い方
```bash
cd /path/to/this/repo
chmod +x start_game.command
./start_game.command
```

> Finder からダブルクリックで使う場合も、最初に一度だけ `chmod +x` を実行してください。

### 3) Automator に貼る場合の安全なスクリプト
Automator の「シェルスクリプトを実行」へ貼るなら、固定パス (`/workspace/-`) ではなく次を使ってください。

```bash
#!/bin/bash
cd "$(dirname "$1")"
./start_game.command
```

「入力の引き渡し」を `引数として` にし、アプリに `start_game.command` をドラッグして渡す形にすると動作が安定します。
