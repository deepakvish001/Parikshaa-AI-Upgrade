#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int possible(long long W, int c, long long d, int n, const long long* t, long long* leave, int* best) {
    const long long none = 9223372036854775807LL;
    int head = 0, tail = 0;
    leave[0] = -d;
    for (int j = 1; j <= n; j++) {
        int i = j - 1;
        leave[j] = none;
        if (leave[i] != none && leave[i] + d <= t[i] + W) {
            while (tail > head && leave[best[tail - 1]] >= leave[i]) tail--;
            best[tail++] = i;
        }
        while (tail > head && (best[head] < j - c || t[j - 1] - t[best[head]] > W)) head++;
        if (tail > head) {
            long long x = leave[best[head]] + d;
            leave[j] = x > t[j - 1] ? x : t[j - 1];
        }
    }
    return leave[n] != none;
}

/* Return the smallest possible longest wait. */
long long smallest_wait(int c, long long d, int n, const long long* t) {
    long long* leave = (long long*)malloc((n + 1) * sizeof(long long));
    int* best = (int*)malloc((n + 1) * sizeof(int));
    long long low = 0, high = (long long)n * d;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (possible(mid, c, d, n, t, leave, best)) high = mid;
        else low = mid + 1;
    }
    free(leave);
    free(best);
    return low;
}

int main(void) {
    int n, c;
    long long d;
    if (scanf("%d %d %lld", &n, &c, &d) != 3) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    printf("%lld\n", smallest_wait(c, d, n, t));
    free(t);
    return 0;
}
