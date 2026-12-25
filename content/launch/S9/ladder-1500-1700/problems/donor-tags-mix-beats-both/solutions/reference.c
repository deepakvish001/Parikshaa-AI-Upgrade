#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int bit_length(int x) {
    int len = 0;
    while (x) {
        len++;
        x >>= 1;
    }
    return len;
}

/* Returns the number of pairs whose XOR is larger than both tags. */
long long count_pairs(int n, const int* a) {
    long long top[32] = {0};
    for (int i = 0; i < n; i++) top[bit_length(a[i])]++;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int len = bit_length(a[i]);
        for (int l = 1; l < len; l++)
            if (!((a[i] >> (l - 1)) & 1)) total += top[l];
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_pairs(n, a));
    free(a);
    return 0;
}
