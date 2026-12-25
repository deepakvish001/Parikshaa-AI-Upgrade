#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a and b hold the wagon lengths from the wall. Returns the spots and writes the longest walk. */
int gangway_spots(int n, int m, const int* a, const int* b, long long* longest) {
    int i = 0, j = 0, spots = 0;
    long long left = a[0], right = b[0], last = 0;
    *longest = 0;
    while (i < n - 1 && j < m - 1) {
        if (left < right) {
            left += a[++i];
        } else if (right < left) {
            right += b[++j];
        } else {
            spots++;
            if (left - last > *longest) *longest = left - last;
            last = left;
            left += a[++i];
            right += b[++j];
        }
    }
    return spots;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    long long longest;
    int spots = gangway_spots(n, m, a, b, &longest);
    printf("%d %lld\n", spots, longest);
    free(a);
    free(b);
    return 0;
}
