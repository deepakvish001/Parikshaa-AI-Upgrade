#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the leftmost winning start slot (from 1), or -1. */
int first_crate(const char* shelf, int k) {
    static int g[4005], starts[4005], lengths[4005];
    static char seen[16400];
    int n = strlen(shelf), begin = 0, longest = 0, count = 0;
    for (int i = 0; i <= n; i++) {
        if (i == n || shelf[i] == '#') {
            if (i > begin) {
                starts[count] = begin;
                lengths[count++] = i - begin;
                if (i - begin > longest) longest = i - begin;
            }
            begin = i + 1;
        }
    }
    for (int length = k; length <= longest; length++) {
        memset(seen, 0, sizeof(seen));
        int rest = length - k;
        for (int p = 0; p <= rest / 2; p++) seen[g[p] ^ g[rest - p]] = 1;
        while (seen[g[length]]) g[length]++;
    }
    int total = 0;
    for (int i = 0; i < count; i++) total ^= g[lengths[i]];
    for (int i = 0; i < count; i++)
        for (int p = 0; p + k <= lengths[i]; p++)
            if ((total ^ g[lengths[i]] ^ g[p] ^ g[lengths[i] - k - p]) == 0) return starts[i] + p + 1;
    return -1;
}

int main(void) {
    int n, k;
    static char shelf[4005];
    if (scanf("%d %d %4000s", &n, &k, shelf) != 3) return 0;
    printf("%d\n", first_crate(shelf, k));
    return 0;
}
