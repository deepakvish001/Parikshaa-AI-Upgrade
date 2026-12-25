#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a: the card numbers around the ring. Returns the largest total. */
long long best_score(int n, int k, const int* a) {
    int g = n, b = k;
    while (b != 0) {
        int t = g % b;
        g = b;
        b = t;
    }
    long long total = 0, lost[2] = {0, 0};
    for (int i = 0; i < n; i++) total += abs(a[i]);
    for (int r = 0; r < g; r++) {
        int odd = 0, smallest = 2000000000;
        for (int i = r; i < n; i += g) {
            if (a[i] < 0) odd ^= 1;
            if (abs(a[i]) < smallest) smallest = abs(a[i]);
        }
        lost[1 - odd] += 2LL * smallest;
    }
    if ((k / g) % 2 == 0) return total - lost[0];
    return total - (lost[0] < lost[1] ? lost[0] : lost[1]);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_score(n, k, a));
    free(a);
    return 0;
}
