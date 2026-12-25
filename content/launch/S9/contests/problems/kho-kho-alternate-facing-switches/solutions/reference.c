#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_switches(const char* facing, int k) {
    long long best = -1;
    int n = (int)strlen(facing);
    int* balance = (int*)malloc(k * sizeof(int));
    for (int first = 0; first < 2; first++) {
        for (int j = 0; j < k; j++) balance[j] = 0;
        long long total = 0;
        for (int i = 0; i < n; i++) {
            int have = facing[i] == 'R' ? 1 : 0;
            int want = (i + first) % 2;
            balance[i % k] += have - want;
            total += balance[i % k] < 0 ? -balance[i % k] : balance[i % k];
        }
        int fits = 1;
        for (int j = 0; j < k; j++)
            if (balance[j] != 0) fits = 0;
        if (fits && (best < 0 || total < best)) best = total;
    }
    free(balance);
    return best;
}

int main(void) {
    int n, k;
    static char facing[200005];
    if (scanf("%d %d %200000s", &n, &k, facing) != 3) return 0;
    printf("%lld\n", min_switches(facing, k));
    return 0;
}
