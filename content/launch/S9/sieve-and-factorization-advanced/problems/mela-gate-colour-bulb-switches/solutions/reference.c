#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* colour[i] is the colour of bulb i, for i = 1..n. Return the fewest presses. */
long long min_presses(int n, int c, const int* colour) {
    long long* added = (long long*)calloc(n + 1, sizeof(long long));
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long need = (c - (colour[i] + added[i]) % c) % c;
        total += need;
        if (need) {
            for (int j = i + i; j <= n; j += i) added[j] += need;
        }
    }
    free(added);
    return total;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* colour = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &colour[i]);
    printf("%lld\n", min_presses(n, c, colour));
    free(colour);
    return 0;
}
