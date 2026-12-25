#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the home of the parcel on shelf i, 1-indexed. Returns the plans modulo 1000000007. */
long long count_plans(int n, const int* p) {
    const long long MOD = 1000000007LL;
    char* seen = (char*)calloc(n + 1, 1);
    int* copies = (int*)calloc(n + 1, sizeof(int));
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;
        }
        copies[length]++;
    }
    long long answer = 1;
    for (int length = 1; length <= n; length++) {
        long long before = 0, now = 1;
        for (int c = 1; c <= copies[length]; c++) {
            long long next_value = (now + (c - 1) * before) % MOD * length % MOD;
            before = now;
            now = next_value;
        }
        answer = answer * now % MOD;
    }
    free(seen); free(copies);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%lld\n", count_plans(n, p));
    free(p);
    return 0;
}
