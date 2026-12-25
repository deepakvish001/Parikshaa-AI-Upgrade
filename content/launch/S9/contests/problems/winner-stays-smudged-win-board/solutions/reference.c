#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long count_orders(int n, const int* wins) {
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    long long* ways = (long long*)calloc(n + 2, sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inverse[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    ways[n + 1] = 1;
    long long reach = 1;
    int forced = n + 1;
    for (int p = n; p >= 1; p--) {
        int w = wins[p - 1];
        if (w == -1) {
            ways[p] = reach;
        } else {
            int q = p > 1 ? p + w : w + 2;
            if (p < q && q <= forced) ways[p] = ways[q] * fact[q - 2] % MOD * inverse[p - 1] % MOD;
        }
        if (w > 0) {
            reach = ways[p];
            forced = p;
        } else {
            reach = (reach * (p - 1) + ways[p]) % MOD;
        }
    }
    long long answer = ways[1];
    free(fact);
    free(inverse);
    free(ways);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* wins = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &wins[i]);
    printf("%lld\n", count_orders(n, wins));
    free(wins);
    return 0;
}
