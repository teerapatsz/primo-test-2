export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const result: number[] = [];
    let i1 = collection_1.length - 1; // collection_1 is sorted descending
    let i2 = 0; // collection_2 is sorted ascending
    let i3 = 0; // collection_3 is sorted ascending

    while (i1 >= 0 || i2 < collection_2.length || i3 < collection_3.length) {
        const val1 = i1 >= 0 ? collection_1[i1] : Infinity;
        const val2 = i2 < collection_2.length ? collection_2[i2] : Number.POSITIVE_INFINITY;
        const val3 = i3 < collection_3.length ? collection_3[i3] : Number.POSITIVE_INFINITY;

        if (val1 <= val2 && val1 <= val3) {
            result.push(val1);
            i1--;
        } else if (val2 <= val1 && val2 <= val3) {
            result.push(val2);
            i2++;
        } else {
            result.push(val3);
            i3++;
        }
    }

    return result;
}
