#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;
static long long fact[200005], inv[200005];

/* ways from (a, b) to (i, j) that never have more pulls than pushes */
static long long walks(int a, int b, int i, int j) {
    int di = i - a, dj = j - b, h = a - b;
    long long path = inv[di] * inv[dj] % MOD;
    if (dj > h) path = (path - inv[di + h + 1] * inv[dj - h - 1] % MOD + MOD) % MOD;
    return fact[di + dj] * path % MOD;
}

static int by_moment(const void* p, const void* q) {
    const int* x = (const int*)p;
    const int* y = (const int*)q;
    return x[0] != y[0] ? x[0] - y[0] : x[1] - y[1];
}

/* red[2t] and red[2t+1] are the pushes and pulls of the t-th red moment */
int count_shunts(int n, int k, const int* red) {
    int size = 2 * n + 1;
    fact[0] = 1;
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[size], e = MOD - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[size] = r;
    for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    int* points = (int*)malloc((k + 1) * 2 * sizeof(int));
    for (int t = 0; t < 2 * k; t++) points[t] = red[t];
    qsort(points, k, 2 * sizeof(int), by_moment);
    points[2 * k] = n;
    points[2 * k + 1] = n;
    for (int t = 0; t < k; t++)
        if (points[2 * t] == n && points[2 * t + 1] == n) {
            free(points);
            return 0;
        }
    long long* ways = (long long*)malloc((k + 1) * sizeof(long long));
    for (int t = 0; t <= k; t++) {
        int i = points[2 * t], j = points[2 * t + 1];
        long long first = walks(0, 0, i, j);
        for (int u = 0; u < t; u++) {
            int a = points[2 * u], b = points[2 * u + 1];
            if (b <= j) first = (first + (MOD - ways[u]) * walks(a, b, i, j)) % MOD;
        }
        ways[t] = first;
    }
    int answer = (int)ways[k];
    free(points);
    free(ways);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* red = (int*)malloc((2 * k + 1) * sizeof(int));
    for (int t = 0; t < 2 * k; t++) scanf("%d", &red[t]);
    printf("%d\n", count_shunts(n, k, red));
    free(red);
    return 0;
}
