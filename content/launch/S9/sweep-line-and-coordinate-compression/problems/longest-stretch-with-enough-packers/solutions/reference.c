#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* in[i] and out[i] are the minutes of shift i. Return the longest time with at least k packers. */
int longest_stretch(int n, int k, int* in, int* out) {
    qsort(in, n, sizeof(int), cmp_int);
    qsort(out, n, sizeof(int), cmp_int);
    int best = 0, inside = 0, start = -1;
    int i = 0, j = 0;
    while (j < n) {
        int minute = (i < n && in[i] < out[j]) ? in[i] : out[j];
        while (i < n && in[i] == minute) inside++, i++;
        while (j < n && out[j] == minute) inside--, j++;
        if (inside >= k && start < 0) start = minute;
        else if (inside < k && start >= 0) {
            if (minute - start > best) best = minute - start;
            start = -1;
        }
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* in = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &in[i], &out[i]);
    printf("%d\n", longest_stretch(n, k, in, out));
    return 0;
}
