/**
 * Application Entry Point
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('seat-form');
    const leftBlockContainer = document.getElementById('left-block');
    const rightBlockContainer = document.getElementById('right-block');

    // 初期描画
    renderEmptyMap();

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const params = {
            A: parseInt(formData.get('A')) || 0,
            B: parseInt(formData.get('B')) || 0,
            C: parseInt(formData.get('C')) || 0,
            D: parseInt(formData.get('D')) || 0,
            E: parseInt(formData.get('E')) || 0,
            F: parseInt(formData.get('F')) || 0,
            G: parseInt(formData.get('G')) || 0,
            H: parseInt(formData.get('H')) || 0,
        };

        try {
            const response = await window.Api.fetchSeatArrangement(params);
            if (response.status === 'success') {
                renderMap(response.data);
            }
        } catch (error) {
            console.error('Failed to arrange seats:', error);
            alert('席割りの実行に失敗しました。');
        }
    });

    function renderEmptyMap() {
        const emptyData = {};
        ['L', 'R'].forEach(block => {
            for (let r = 1; r <= 9; r++) {
                for (let c = 1; c <= 22; c++) {
                    const id = `${block}-${r}-${c}`;
                    emptyData[id] = { id, block, row: r, col: c, group: null };
                }
            }
        });
        renderMap(emptyData);
    }

    function renderMap(seatData) {
        leftBlockContainer.innerHTML = '';
        rightBlockContainer.innerHTML = '';

        // Row 9 (上) から Row 1 (下) の順に描画
        const leftLabels = document.getElementById('left-row-labels');
        const rightLabels = document.getElementById('right-row-labels');
        leftLabels.innerHTML = '';
        rightLabels.innerHTML = '';

        for (let r = 9; r >= 1; r--) {
            // Add row label
            const lLabel = document.createElement('div');
            lLabel.textContent = r;
            leftLabels.appendChild(lLabel);

            for (let c = 1; c <= 22; c++) {
                const lId = `L-${r}-${c}`;
                leftBlockContainer.appendChild(createSeatElement(seatData[lId]));
            }
        }

        for (let r = 9; r >= 1; r--) {
            for (let c = 1; c <= 22; c++) {
                const rId = `R-${r}-${c}`;
                rightBlockContainer.appendChild(createSeatElement(seatData[rId]));
            }
            // Add row label
            const rLabel = document.createElement('div');
            rLabel.textContent = r;
            rightLabels.appendChild(rLabel);
        }
    }

    function createSeatElement(seat) {
        const div = document.createElement('div');
        div.className = 'seat';
        if (seat.group) {
            div.classList.add(`group-${seat.group}`);
            div.textContent = seat.group;
            div.title = seat.id;
        }
        return div;
    }
});
