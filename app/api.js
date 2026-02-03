/**
 * API Communication (GAS Stub)
 */

const Api = {
    // 実際の発行されたウェブアプリURLをここに貼り付けてください
    GAS_URL: '',

    /**
     * GASに席割りリクエストを送信する。
     */
    async fetchSeatArrangement(params) {
        console.log('Fetching arrangement with params:', params);

        // URLが設定されている場合は実際にGASへリクエスト
        if (this.GAS_URL) {
            try {
                const response = await fetch(this.GAS_URL, {
                    method: 'POST',
                    body: JSON.stringify(params)
                });
                return await response.json();
            } catch (error) {
                console.error('GAS Communication Error:', error);
                throw error;
            }
        }

        // 開発用モック: ローカルの logic.js を実行
        return new Promise((resolve) => {
            setTimeout(() => {
                const arranger = new window.SeatArranger();
                const result = arranger.arrange(params);
                resolve({
                    status: 'success',
                    data: result
                });
            }, 500); // ネットワーク遅延のシミュレーション
        });
    }
};

window.Api = Api;
