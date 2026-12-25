#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* x[i] is the code of parcel i. Returns the number of keys and writes the smallest key. */
int good_keys(int n, const int* x, int* smallest) {
    int fixed_bits = 0, key = 0;
    *smallest = -1;
    for (int i = 0; i + 1 < n; i++) {
        int differ = x[i] ^ x[i + 1];
        if (differ == 0) return 0;
        int bit = 31 - __builtin_clz(differ);
        int want = ((x[i] >> bit) & 1) ^ (i & 1);
        if (((fixed_bits >> bit) & 1) && ((key >> bit) & 1) != want) return 0;
        fixed_bits |= 1 << bit;
        key |= want << bit;
    }
    *smallest = key;
    return 1 << (30 - __builtin_popcount(fixed_bits));
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    int smallest;
    int ways = good_keys(n, x, &smallest);
    printf("%d %d\n", ways, smallest);
    free(x);
    return 0;
}
