#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

int seen_total(int n, const int* h) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (h[i] > top) top = h[i];
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    int* tree = (int*)malloc((top + 1) * sizeof(int));
    for (int side = 0; side < 2; side++) {
        memset(tree, 0, (top + 1) * sizeof(int));
        for (int seen = 0; seen < n; seen++) {
            int at = side == 0 ? seen : n - 1 - seen;
            int smaller = 0;
            for (int i = h[at] - 1; i > 0; i &= i - 1) smaller += tree[i];
            (side == 0 ? left : right)[at] = seen - smaller;
            for (int i = h[at]; i <= top; i += i & -i) tree[i]++;
        }
    }
    long long* power = (long long*)malloc(n * sizeof(long long));
    power[0] = 1;
    for (int i = 1; i < n; i++) power[i] = power[i - 1] * 2 % MOD;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long add = power[n - 1 - left[i]] + power[n - 1 - right[i]] - power[n - 1 - left[i] - right[i]];
        total = (total + add + MOD) % MOD;
    }
    free(left);
    free(right);
    free(tree);
    free(power);
    return (int)total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &h[i]) != 1) return 0;
    printf("%d\n", seen_total(n, h));
    free(h);
    return 0;
}
