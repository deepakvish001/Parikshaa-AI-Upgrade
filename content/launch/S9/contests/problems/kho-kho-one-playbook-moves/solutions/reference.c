#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min_effort(int n, const int* moves, int p) {
    int total = 0;
    for (int b = 0; b < 30; b++) {
        int c = 0;
        for (int i = 0; i < n; i++) c += (moves[i] >> b) & 1;
        if (c > 0) total += n - c < p ? n - c : p;
    }
    return total;
}

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    int* moves = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &moves[i]);
    printf("%d\n", min_effort(n, moves, p));
    free(moves);
    return 0;
}
