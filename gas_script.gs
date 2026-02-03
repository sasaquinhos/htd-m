/**
 * Seat Arranger GAS Script
 * 
 * 使い方:
 * 1. Google スプレッドシートを作成
 * 2. 「拡張機能」 > 「Apps Script」を選択
 * 3. このコードを貼り付けて保存
 * 4. 「デプロイ」 > 「新しいデプロイ」 > 「ウェブアプリ」として公開
 * 5. 発行された URL を projectB/app/api.js に設定してください。
 */

function doPost(e) {
  const params = JSON.parse(e.postData.contents);
  const result = arrangeSeats(params);
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'success',
    data: result
  })).setMimeType(ContentService.MimeType.JSON);
}

function arrangeSeats(params) {
  // logic.js と同等のロジックをここに移植、または logic.js の結果を
  // スプレッドシートに書き込む処理などを記述します。
  // 現在はフロントエンド側でロジックを実行していますが、
  // 永続化が必要な場合は GAS 側で管理することになります。
  
  // ダミーレスポンス
  return { message: "GAS received data", params: params };
}
