#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lo and hi hold shelves 1..n at index 0..n-1. Returns the winning shelves and writes the first push. */
int trolley_game(int n, const int* lo, const int* hi, int* first) {
    int* near = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = 0; i < 2 * n + 2; i++) near[i] = n + 1;
    int wins = 0;
    *first = -1;
    for (int i = n; i >= 1; i--) {
        int target = near[i + lo[i - 1]];
        int winning = target <= n && target <= i + hi[i - 1];
        near[i] = winning ? near[i + 1] : i;
        wins += winning;
        if (i == 1 && winning) *first = target;
    }
    free(near);
    return wins;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* lo = (int*)malloc(n * sizeof(int));
    int* hi = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    int first;
    int wins = trolley_game(n, lo, hi, &first);
    printf("%d %d\n", wins, first);
    return 0;
}
