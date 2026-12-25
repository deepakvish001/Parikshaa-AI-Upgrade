#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

/* n[i] and last[i] describe query i. Writes the q answers into answer. */
void best_batch(int m, const int* sizes, int q, const int* n, const int* last, int* answer) {
    int* order = (int*)malloc(m * sizeof(int));
    memcpy(order, sizes, m * sizeof(int));
    qsort(order, m, sizeof(int), by_value);
    int top = 0;
    for (int i = 0; i < q; i++) if (n[i] > top) top = n[i];
    int* one = (int*)calloc(top + 1, sizeof(int));
    int* two = (int*)calloc(top + 1, sizeof(int));
    for (int x = 1; x <= top; x++) {
        for (int j = 0; j < m && order[j] <= x; j++) {
            int s = order[j], y = x - s;
            if (one[y] == 0 || (one[y] == s && two[y] == 0)) {
                if (one[x] == 0) one[x] = s;
                else { two[x] = s; break; }
            }
        }
    }
    for (int i = 0; i < q; i++) {
        int pick = one[n[i]] != last[i] ? one[n[i]] : two[n[i]];
        answer[i] = pick ? pick : -1;
    }
    free(order);
    free(one);
    free(two);
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    int* sizes = (int*)malloc(m * sizeof(int));
    int* n = (int*)malloc(q * sizeof(int));
    int* last = (int*)malloc(q * sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &sizes[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &n[i], &last[i]);
    best_batch(m, sizes, q, n, last, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
