#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i - 1] is the clerk at counter i. Returns the swaps and writes the rotations. */
int restore_counters(int n, const int* p, int* rotations) {
    char* seen = (char*)calloc(n, 1);
    int odd = 0, even = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at] - 1) {
            seen[at] = 1;
            length++;
        }
        if (length % 2) odd++;
        else even++;
    }
    free(seen);
    int swaps = even % 2;
    *rotations = (n - odd - 2 * swaps) / 2;
    return swaps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int rotations;
    int swaps = restore_counters(n, p, &rotations);
    printf("%d %d\n", swaps, rotations);
    free(p);
    return 0;
}
