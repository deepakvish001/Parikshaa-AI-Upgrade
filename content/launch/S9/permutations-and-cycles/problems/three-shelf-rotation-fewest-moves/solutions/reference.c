#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the home of the parcel on shelf i, 1-indexed. Returns the turns or -1. */
int fewest_turns(int n, const int* p) {
    char* seen = (char*)calloc(n + 1, 1);
    int odd = 0, even = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;
        }
        if (length % 2) odd++;
        else even++;
    }
    free(seen);
    if (even % 2) return -1;
    return (n - odd) / 2;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", fewest_turns(n, p));
    free(p);
    return 0;
}
