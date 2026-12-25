#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* every set of the items as one number: weight * 64 + how many items, in sorted order */
long long* sorted_keys(const long long* items, int m, int* length) {
    long long* keys = (long long*)malloc(sizeof(long long) << m);
    long long* merged = (long long*)malloc(sizeof(long long) << m);
    int size = 1;
    keys[0] = 0;
    for (int p = 0; p < m; p++) {
        long long add = items[p] * 64 + 1;
        int a = 0, b = 0;
        for (int k = 0; k < size * 2; k++) {
            if (b >= size || (a < size && keys[a] <= keys[b] + add)) merged[k] = keys[a++];
            else merged[k] = keys[b++] + add;
        }
        long long* other = keys;
        keys = merged;
        merged = other;
        size *= 2;
    }
    free(merged);
    *length = size;
    return keys;
}
int fewest_parcels(int n, const long long* w, long long t) {
    int left_size, right_size;
    long long* left = sorted_keys(w, n / 2, &left_size);
    long long* right = sorted_keys(w + n / 2, n - n / 2, &right_size);
    int best = -1;
    int i = left_size;
    for (int j = 0; j < right_size; j++) {
        long long need = (t - right[j] / 64) * 64;
        while (i > 0 && left[i - 1] >= need) i--;
        if (i < left_size && left[i] - need < 64) {
            int used = (int)(left[i] - need + right[j] % 64);
            if (best < 0 || used < best) best = used;
        }
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    long long t, w[40];
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%d\n", fewest_parcels(n, w, t));
    return 0;
}
