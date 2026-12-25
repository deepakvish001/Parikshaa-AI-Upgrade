#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_groups(int n, const int* lot) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (lot[i] > top) top = lot[i];
    int* cnt = (int*)calloc(top + 1, sizeof(int));
    int* below = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i < n; i++) cnt[lot[i]]++;
    int answer = 0;
    for (int v = 1; v <= top; v++) {
        if (cnt[v] == 0) continue;
        int chain = below[v] + cnt[v];
        if (chain > answer) answer = chain;
        for (int m = 2 * v; m <= top; m += v)
            if (below[m] < chain) below[m] = chain;
    }
    free(cnt);
    free(below);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* lot = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &lot[i]);
    printf("%d\n", fewest_groups(n, lot));
    free(lot);
    return 0;
}
