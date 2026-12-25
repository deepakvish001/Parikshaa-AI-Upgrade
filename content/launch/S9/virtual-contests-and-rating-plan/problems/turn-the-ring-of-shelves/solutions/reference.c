#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i] is the door (1..n) of the parcel on shelf i+1. Returns the total and writes s. */
long long best_turn(int n, const int* d, int* best_s) {
    int* cnt = (int*)calloc(n, sizeof(int));
    int* pre = (int*)calloc(2 * n + 1, sizeof(int));
    for (int i = 0; i < n; i++) cnt[((d[i] - 1 - i) % n + n) % n]++;
    for (int k = 0; k < 2 * n; k++) pre[k + 1] = pre[k] + cnt[k % n];
    int half = n / 2, far = (n + 1) / 2 + 1;
    long long total = 0;
    for (int x = 0; x < n; x++) total += (long long)cnt[x] * (x < n - x ? x : n - x);
    long long best = total;
    int turn = 0;
    for (int s = 1; s < n; s++) {
        int p = s - 1;
        int cheaper = pre[p + half + 1] - pre[p + 1];
        int dearer = cnt[p];
        if (far < n) dearer += pre[p + n] - pre[p + far];
        total += dearer - cheaper;
        if (total < best) {
            best = total;
            turn = s;
        }
    }
    free(cnt);
    free(pre);
    *best_s = turn;
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int s;
    long long total = best_turn(n, d, &s);
    printf("%lld %d\n", total, s);
    free(d);
    return 0;
}
