#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Write into out[i] the number of lit patches after press i. */
void lit_blocks(int n, int q, const int* presses, int* out) {
    int* key = (int*)malloc(q * sizeof(int));
    char* on = (char*)calloc(q, 1);
    memcpy(key, presses, q * sizeof(int));
    qsort(key, q, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < q; i++)
        if (size == 0 || key[size - 1] != key[i]) key[size++] = key[i];
    int patches = 0;
    for (int i = 0; i < q; i++) {
        int x = presses[i];
        int at = (int)((int*)bsearch(&x, key, size, sizeof(int), by_value) - key);
        int joined = 0;
        if (at > 0 && key[at - 1] == x - 1 && on[at - 1]) joined++;
        if (at + 1 < size && key[at + 1] == x + 1 && on[at + 1]) joined++;
        patches += on[at] ? joined - 1 : 1 - joined;
        on[at] = !on[at];
        out[i] = patches;
    }
    free(key);
    free(on);
}

int main(void) {
    static int presses[100000], out[100000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, q;
        if (scanf("%d %d", &n, &q) != 2) return 0;
        for (int i = 0; i < q; i++) scanf("%d", &presses[i]);
        lit_blocks(n, q, presses, out);
        for (int i = 0; i < q; i++) printf("%d ", out[i]);
        printf("\n");
    }
    return 0;
}
