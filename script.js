
class MinHeap {
    constructor(arr = []) {
        this.heap = [];

        for (let num of arr) {
            this.push(num);
        }
    }

    size() {
        return this.heap.length;
    }

    push(val) {
        this.heap.push(val);

        let i = this.heap.length - 1;

        // Heapify up
        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (this.heap[parent] <= this.heap[i]) {
                break;
            }

            [this.heap[parent], this.heap[i]] =
                [this.heap[i], this.heap[parent]];

            i = parent;
        }
    }

    pop() {
        if (this.heap.length === 0) {
            return null;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        let min = this.heap[0];

        this.heap[0] = this.heap.pop();

        let i = 0;
        let n = this.heap.length;

        // Heapify down
        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let smallest = i;

            if (left < n &&
                this.heap[left] < this.heap[smallest]) {
                smallest = left;
            }

            if (right < n &&
                this.heap[right] < this.heap[smallest]) {
                smallest = right;
            }

            if (smallest === i) {
                break;
            }

            [this.heap[i], this.heap[smallest]] =
                [this.heap[smallest], this.heap[i]];

            i = smallest;
        }

        return min;
    }
}

function mincost(arr) {
    let heap = new MinHeap(arr);

    let totalCost = 0;

    while (heap.size() > 1) {
        let first = heap.pop();
        let second = heap.pop();

        let curr = first + second;

        totalCost += curr;

        heap.push(curr);
    }

    return totalCost;
}
