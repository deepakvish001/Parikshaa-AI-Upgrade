#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int works(int need, const int* have) {
    for (int b = 0; b < 20; b++)
        if ((need >> b & 1) && have[b] < 2) return 0;
    return 1;
}

/* Returns the start of the best run (or -1) and writes its length (or -1). */
int shortest_run(int n, int need, const int* a, int* out_length) {
    int have[20] = {0};
    int start = -1, length = n + 1, left = 0;
    for (int right = 0; right < n; right++) {
        for (int b = 0; b < 20; b++) have[b] += a[right] >> b & 1;
        while (works(need, have)) {
            if (right - left + 1 < length) {
                start = left + 1;
                length = right - left + 1;
            }
            for (int b = 0; b < 20; b++) have[b] -= a[left] >> b & 1;
            left++;
        }
    }
    *out_length = start < 0 ? -1 : length;
    return start;
}

int main(void) {
    int n, need;
    if (scanf("%d %d", &n, &need) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int length;
    int start = shortest_run(n, need, a, &length);
    printf("%d %d\n", start, length);
    free(a);
    return 0;
}
