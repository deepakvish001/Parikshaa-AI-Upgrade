#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long gap, total;
} Share;

/* merges two lists sorted by (gap, total) */
static void join(const Share* a, int m, const Share* b, int k, Share* out) {
    int i = 0, j = 0;
    for (int p = 0; p < m + k; p++) {
        if (j >= k || (i < m && (a[i].gap < b[j].gap || (a[i].gap == b[j].gap && a[i].total <= b[j].total)))) out[p] = a[i++];
        else out[p] = b[j++];
    }
}

static Share* shares(const long long* w, int m, int* length) {
    int size = 1;
    Share* list = (Share*)calloc(1, sizeof(Share));
    for (int p = 0; p < m; p++) {
        long long x = w[p];
        Share* aman = (Share*)malloc(sizeof(Share) * size);
        Share* bittu = (Share*)malloc(sizeof(Share) * size);
        Share* two = (Share*)malloc(sizeof(Share) * size * 2);
        Share* three = (Share*)malloc(sizeof(Share) * size * 3);
        for (int i = 0; i < size; i++) {
            aman[i].gap = list[i].gap - x;
            bittu[i].gap = list[i].gap + x;
            aman[i].total = bittu[i].total = list[i].total + x;
        }
        join(aman, size, list, size, two);
        join(two, size * 2, bittu, size, three);
        free(aman);
        free(bittu);
        free(two);
        free(list);
        list = three;
        size *= 3;
    }
    *length = size;
    return list;
}
long long heaviest_share(int n, const long long* w, long long d) {
    int ls, rs;
    Share* left = shares(w, n / 2, &ls);
    Share* right = shares(w + n / 2, n - n / 2, &rs);
    long long best = -1;
    int j = rs - 1;
    for (int i = 0; i < ls; i++) {
        long long need = d - left[i].gap;
        while (j >= 0 && right[j].gap > need) j--;
        if (j >= 0 && right[j].gap == need && left[i].total + right[j].total > best) best = left[i].total + right[j].total;
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    long long d, w[32];
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", heaviest_share(n, w, d));
    return 0;
}
