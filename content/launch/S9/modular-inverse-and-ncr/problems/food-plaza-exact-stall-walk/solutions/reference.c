#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;
static long long fact[200005], inv[200005];

static long long ways(int dx, int dy) {
    return fact[dx + dy] * inv[dx] % MOD * inv[dy] % MOD;
}

int count_walks(int A, int B, int x1, int y1, int x2, int y2, int t) {
    int size = A + B;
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
    long long total = 0, met = 0;
    int left = y2 - y1 + 1, below = x2 - x1 + 1;
    for (int k = 0; k < left + below; k++) {
        int ex = k < left ? x1 : x1 + (k - left);
        int ey = k < left ? y1 + k : y1;
        long long before = k < left ? ways(x1 - 1, ey) : ways(ex, y1 - 1);
        if (t == 0) {
            met = (met + before * ways(A - ex, B - ey)) % MOD;
            continue;
        }
        long long found = 0;
        int u = ex + t - 1 - (y2 - ey);
        if (ex <= u && u <= x2) found += ways(u - ex, y2 - ey) * ways(A - u, B - y2 - 1) % MOD;
        int v = ey + t - 1 - (x2 - ex);
        if (ey <= v && v <= y2) found += ways(x2 - ex, v - ey) * ways(A - x2 - 1, B - v) % MOD;
        total = (total + before * (found % MOD)) % MOD;
    }
    if (t == 0) return (int)((ways(A, B) - met + MOD) % MOD);
    return (int)total;
}

int main(void) {
    int A, B, x1, y1, x2, y2, t;
    if (scanf("%d %d %d %d %d %d %d", &A, &B, &x1, &y1, &x2, &y2, &t) != 7) return 0;
    printf("%d\n", count_walks(A, B, x1, y1, x2, y2, t));
    return 0;
}
