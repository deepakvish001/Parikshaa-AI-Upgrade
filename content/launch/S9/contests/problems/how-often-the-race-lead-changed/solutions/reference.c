#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* asha[2*i] is d and asha[2*i+1] is s of the i-th stretch; bela the same. */
int lead_changes(int n, int m, const int* asha, const int* bela) {
    int i = 0, j = 0, last = 0, changes = 0;
    int left_a = asha[0], left_b = bela[0];
    long long gap = 0;
    while (i < n && j < m) {
        int step = left_a < left_b ? left_a : left_b;
        gap += (long long)step * (asha[2 * i + 1] - bela[2 * j + 1]);
        if (gap != 0) {
            int now = gap > 0 ? 1 : -1;
            if (last != 0 && now != last) changes++;
            last = now;
        }
        left_a -= step;
        left_b -= step;
        if (left_a == 0 && ++i < n) left_a = asha[2 * i];
        if (left_b == 0 && ++j < m) left_b = bela[2 * j];
    }
    return changes;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* asha = (int*)malloc(sizeof(int) * 2 * n);
    int* bela = (int*)malloc(sizeof(int) * 2 * m);
    for (int i = 0; i < 2 * n; i++) scanf("%d", &asha[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &bela[i]);
    printf("%d\n", lead_changes(n, m, asha, bela));
    free(asha);
    free(bela);
    return 0;
}
