/**
 * Seat Management Logic - Absolute Column-Restricted Row-Major Edition (H-Horizontal Fixed)
 */

class SeatArranger {
    constructor() {
        this.rows = 9;
        this.cols = 22;
        this.blocks = ['L', 'R'];
        this.seats = this.initSeats();
    }

    initSeats() {
        const seats = {};
        this.blocks.forEach(block => {
            for (let r = 1; r <= this.rows; r++) {
                for (let c = 1; c <= this.cols; c++) {
                    const id = `${block}-${r}-${c}`;
                    seats[id] = { id, block, row: r, col: c, group: null };
                }
            }
        });
        return seats;
    }

    arrange(params) {
        console.group('--- Seat Arrangement (Column-Restricted Row-Major) ---');
        console.log('Inputs:', params);

        // Reset
        Object.values(this.seats).forEach(s => s.group = null);

        let rem = {
            A: parseInt(params.A) || 0,
            B: parseInt(params.B) || 0,
            C: parseInt(params.C) || 0,
            D: parseInt(params.D) || 0,
            E: parseInt(params.E) || 0,
            F: parseInt(params.F) || 0,
            G: parseInt(params.G) || 0,
            H: parseInt(params.H) || 0,
        };

        const startC = rem.A + 1;

        // 1. Group A: (Full Height, Left)
        for (let c = 1; c <= rem.A; c++) {
            for (let r = 1; r <= 9; r++) {
                const id = `L-${r}-${c}`;
                if (this.seats[id]) this.seats[id].group = 'A';
            }
        }

        const fillBySequence = (group, count, ids) => {
            let rc = count;
            if (rc <= 0) return;
            for (const id of ids) {
                if (rc <= 0) break;
                if (this.seats[id] && !this.seats[id].group) {
                    this.seats[id].group = group;
                    rc--;
                }
            }
            return rc;
        };

        // 2. Group B (Green): Rows 1, 2, 3 only. Row-Major with Passage Wrap.
        let lastBPos = { b: 'L', r: 1, c: startC - 1 };
        const seqB = [];
        for (const b of ['L', 'R']) {
            const sc = (b === 'L') ? startC : 1;
            for (let r of [1, 2, 3]) {
                for (let c = sc; c <= 22; c++) {
                    seqB.push({ b, r, c });
                }
            }
        }
        for (const pos of seqB) {
            if (rem.B <= 0) break;
            const id = `${pos.b}-${pos.r}-${pos.c}`;
            if (this.seats[id] && !this.seats[id].group) {
                this.seats[id].group = 'B';
                rem.B--;
                lastBPos = pos;
            }
        }

        // 3. Group C (Water): Column-Major, Rows 9-4.
        const seqC = [];
        for (const b of ['L', 'R']) {
            const sc = (b === 'L') ? startC : 1;
            for (let c = sc; c <= 22; c++) {
                for (let r of [9, 8, 7, 6, 5, 4]) {
                    seqC.push(`${b}-${r}-${c}`);
                }
            }
        }
        fillBySequence('C', rem.C, seqC);

        // 4. Group F (Blue): Row-Major, starts from B's tail, wraps at passage, skips C.
        const fillF = () => {
            let curB = lastBPos.b;
            let curR = lastBPos.r;
            let curC = lastBPos.c + 1;
            while (rem.F > 0) {
                const blockStart = (curB === 'L') ? startC : 1;
                if (curC > 22) {
                    curR++; curC = blockStart;
                    if (curB === 'L' && curR > 9) { curB = 'R'; curR = 1; curC = 1; }
                    if (curR > 9) break;
                }
                const id = `${curB}-${curR}-${curC}`;
                if (this.seats[id] && !this.seats[id].group) {
                    this.seats[id].group = 'F';
                    rem.F--;
                }
                curC++;
            }
        };
        fillF();

        // 5. Group D (Yellow): Column-Major, Rows 9-6.
        const seqD = [];
        for (const b of ['L', 'R']) {
            const sc = (b === 'L') ? startC : 1;
            for (let c = sc; c <= 22; c++) {
                for (let r of [9, 8, 7, 6]) {
                    seqD.push(`${b}-${r}-${c}`);
                }
            }
        }
        fillBySequence('D', rem.D, seqD);

        // 6. Group E & G (Orange/Purple) - Restoration of Boundary Correction
        const baseSeqE = [];
        for (const b of ['L', 'R']) {
            const sc = (b === 'L') ? startC : 1;
            for (let c = sc; c <= 22; c++) {
                for (let r of [9, 8, 7]) {
                    baseSeqE.push(`${b}-${r}-${c}`);
                }
            }
        }
        const availableE = baseSeqE.filter(id => !this.seats[id].group);
        const seqE = [];
        if (rem.E > 3 && rem.E % 3 === 1) {
            const count = rem.E;
            for (let i = 0; i < count - 4; i++) seqE.push(availableE[i]);
            seqE.push(availableE[rem.E - 4]);
            seqE.push(availableE[rem.E - 3]);
            seqE.push(availableE[rem.E - 1]);
            seqE.push(availableE[rem.E]);
        } else {
            seqE.push(...availableE);
        }
        fillBySequence('E', rem.E, seqE);

        const seqG = [];
        for (const b of ['L', 'R']) {
            const sc = (b === 'L') ? startC : 1;
            for (let c = sc; c <= 22; c++) {
                for (let r of [9, 8]) {
                    seqG.push(`${b}-${r}-${c}`);
                }
            }
        }
        fillBySequence('G', rem.G, seqG);

        // 7. Group H (Red): [PRECISION ROW-MAJOR SPEC]
        // User: "R-5-8が埋まって、R-6-7とR-6-8が余るんじゃないの？"
        // This confirms Row-Major filling (Row by row) within the 8-column boundary.
        const seqH = [];

        // Phase 1: Block L (Row-Major)
        for (let r = 1; r <= 9; r++) {
            for (let c = 1; c <= 22; c++) {
                seqH.push(`L-${r}-${c}`);
            }
        }

        // Phase 2: Block R (Specifically 8-column limit, Row-Major scan)
        for (let r = 1; r <= 9; r++) {
            for (let c = 1; c <= 8; c++) {
                seqH.push(`R-${r}-${c}`);
            }
        }

        // Phase 3: Remainder of R (9-22)
        for (let r = 1; r <= 9; r++) {
            for (let c = 9; c <= 22; c++) {
                seqH.push(`R-${r}-${c}`);
            }
        }

        fillBySequence('H', rem.H, seqH);

        console.log('Precision Row-Major Arrangement Applied.');
        console.groupEnd();
        return this.seats;
    }
}

window.SeatArranger = SeatArranger;
