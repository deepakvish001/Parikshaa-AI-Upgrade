#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b); }

/* Writes for each target the fewest L to H changes, or -1, into answer. */
void flips_needed(int n, const int* weights, const char* roster, int q, const int* targets, int* answer) {
    int* order = (int*)malloc(n * sizeof(int));
    memcpy(order, weights, n * sizeof(int));
    qsort(order, n, sizeof(int), by_value);
    int heavy = 0;
    for (int i = 0; roster[i]; i++) heavy += roster[i] == 'H';
    for (int i = 0; i < q; i++) {
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (order[mid] < targets[i]) low = mid + 1;
            else high = mid;
        }
        answer[i] = low == n ? -1 : (low > heavy ? low - heavy : 0);
    }
    free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* weights = (int*)malloc(n * sizeof(int));
    int* targets = (int*)malloc(q * sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    char* roster = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    scanf("%s", roster);
    for (int i = 0; i < q; i++) scanf("%d", &targets[i]);
    flips_needed(n, weights, roster, q, targets, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
