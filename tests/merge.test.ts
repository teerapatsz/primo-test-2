import { describe, test, expect } from '@jest/globals';
import { merge } from '../src/merge';

describe('merge function', () => {
    test('should merge [5,3,1], [2,4,6], [1,7,8] to [1,1,2,3,4,5,6,7,8]', () => {
        const collection_1 = [5, 3, 1];
        const collection_2 = [2, 4, 6];
        const collection_3 = [1, 7, 8];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 1, 2, 3, 4, 5, 6, 7, 8]);
    });

    test('should merge [], [], [] to []', () => {
        const collection_1: number[] = [];
        const collection_2: number[] = [];
        const collection_3: number[] = [];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([]);
    });

    test('should merge [3,1], [], [2] to [1,2,3]', () => {
        const collection_1 = [3, 1];
        const collection_2: number[] = [];
        const collection_3 = [2];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 2, 3]);
    });

    test('should merge [3,3,1], [1,2], [2,3] to [1,1,2,2,3,3,3]', () => {
        const collection_1 = [3, 3, 1];
        const collection_2 = [1, 2];
        const collection_3 = [2, 3];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 1, 2, 2, 3, 3, 3]);
    });

    test('should merge [-1,-3], [2,4,6], [1] to [-3,-1,1,2,4,6]', () => {
        const collection_1 = [-1, -3];
        const collection_2 = [2, 4, 6];
        const collection_3 = [1];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([-3, -1, 1, 2, 4, 6]);
    });

    test('should merge [-7,-8,-8], [1,2,3], [3,4,5] to [-8,-8,-7,1,2,3,3,4,5]', () => {
        const collection_1 = [-7, -8, -8];
        const collection_2 = [1, 2, 3];
        const collection_3 = [3, 4, 5];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([-8, -8, -7, 1, 2, 3, 3, 4, 5]);
    });

    test('should merge [7,-8,-8], [1,2], [3,4,5] to [-8,-8,1,2,3,4,5,7]', () => {
        const collection_1 = [7, -8, -8];
        const collection_2 = [1, 2];
        const collection_3 = [3, 4, 5];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([-8, -8, 1, 2, 3, 4, 5, 7]);
    });

    test('should merge [1,1,1], [1,1], [1,1,1] to [1,1,1,1,1,1,1,1]', () => {
        const collection_1 = [1, 1, 1];
        const collection_2 = [1, 1];
        const collection_3 = [1, 1, 1];
        const result = merge(collection_1, collection_2, collection_3);
        expect(result).toEqual([1, 1, 1, 1, 1, 1, 1, 1]);
    });
});

