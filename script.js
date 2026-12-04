function mincost(arr) {
    let heap = new MinHeap(arr);

    let totalCost = 0;

    while (heap.size() > 1) {
        let first = heap.pop();
        let second = heap.pop();

        let sum = first + second;

        totalCost += sum;

        heap.push(sum);
    }

    return totalCost;
}

module.exports=mincost;
