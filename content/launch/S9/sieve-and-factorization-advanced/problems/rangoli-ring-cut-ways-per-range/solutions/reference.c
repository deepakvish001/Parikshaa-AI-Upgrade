#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define TOP 100000
static int spf[TOP + 1];
static int latest[TOP + 1][18];

static long long power_of(long long base, long long exp) {
    long long result = 1;
    for (; exp; exp >>= 1, base = base * base % MOD)
        if (exp & 1) result = result * base % MOD;
    return result;
}

static void multiply(long long* tree, int n, int position, long long factor) {
    for (int i = n + 1 - position; i <= n; i += i & -i) tree[i] = tree[i] * factor % MOD;
}

/* Writes, for each order, the number of divisors of lcm(a[l..r]) modulo 1000000007. */
void ring_ways(int n, const int* a, int q, const int* l, const int* r, int* answers) {
    for (int p = 2; p * p <= TOP; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= TOP; m += p) if (!spf[m]) spf[m] = p;
    }
    long long drop[20] = {0};
    for (int k = 1; k < 20; k++) drop[k] = k * power_of(k + 1, MOD - 2) % MOD;
    long long* tree = (long long*)malloc((n + 1) * sizeof(long long));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) tree[i] = 1, head[i] = -1;
    for (int k = 0; k < q; k++) next[k] = head[r[k]], head[r[k]] = k;
    for (int position = 1; position <= n; position++) {
        int rest = a[position - 1];
        long long gain = 1;
        int seen_at[20], removed = 0;
        long long factor_at[20];
        while (rest > 1) {
            int p = spf[rest] ? spf[rest] : rest, e = 0;
            while (rest % p == 0) {
                rest /= p;
                e++;
                if (latest[p][e]) {
                    seen_at[removed] = latest[p][e];
                    factor_at[removed++] = drop[e];
                }
                latest[p][e] = position;
            }
            gain *= e + 1;
        }
        multiply(tree, n, position, gain);
        for (int i = 0; i < removed; i++) multiply(tree, n, seen_at[i], factor_at[i]);
        for (int index = head[position]; index >= 0; index = next[index]) {
            long long result = 1;
            for (int i = n + 1 - l[index]; i > 0; i &= i - 1) result = result * tree[i] % MOD;
            answers[index] = (int)result;
        }
    }
    free(tree);
    free(head);
    free(next);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    ring_ways(n, a, q, l, r, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(a);
    free(l);
    free(r);
    free(answers);
    return 0;
}
