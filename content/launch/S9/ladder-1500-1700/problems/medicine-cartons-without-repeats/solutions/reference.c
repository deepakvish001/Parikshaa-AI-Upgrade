#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Cut c into blocks of at least L distinct numbers. Returns the count mod 1000000007. */
long long count_packings(int n, int L, const int* c) {
    const long long MOD = 1000000007;
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    long long* prefix = (long long*)calloc(n + 2, sizeof(long long));
    int* seen = (int*)calloc(1000001, sizeof(int));
    ways[0] = 1;
    prefix[1] = 1;
    int low = 0;
    for (int i = 1; i <= n; i++) {
        int x = c[i - 1];
        if (seen[x] > low) low = seen[x];
        seen[x] = i;
        int high = i - L;
        if (high >= low) ways[i] = (prefix[high + 1] - prefix[low] + MOD) % MOD;
        prefix[i + 1] = (prefix[i] + ways[i]) % MOD;
    }
    long long answer = ways[n];
    free(ways);
    free(prefix);
    free(seen);
    return answer;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_packings(n, L, c));
    return 0;
}
