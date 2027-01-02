class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set());
        const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set());
        const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set());

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board.length; j++) {
                const value: string = board[i][j];
                if(value === ".") continue;

                const boxIndex: number = Math.floor(i / 3) + Math.floor(j / 3) * 3;
                if (rows[i].has(value) || cols[j].has(value) || boxes[boxIndex].has(value)) {
                    return false;
                }

                rows[i].add(value);
                cols[j].add(value);
                boxes[boxIndex].add(value);
            }
        }
        return true;
    }
}
