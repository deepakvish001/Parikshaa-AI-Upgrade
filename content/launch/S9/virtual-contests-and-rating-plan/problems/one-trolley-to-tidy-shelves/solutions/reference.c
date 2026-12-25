#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] parcels are on shelf i now, b[i] are wanted (0-based). Returns the fewest steps. */
long long min_steps(int n, int c, const int* a, const int* b) {
    int last = 0;
    for (int i = 0; i < n; i++)
        if (a[i] != b[i]) last = i;
    long long total = 0, surplus = 0;
    for (int i = 0; i < last; i++) {
        surplus += a[i] - b[i];
        long long trips = (llabs(surplus) + c - 1) / c;
        if (trips < 1) trips = 1;
        total += 2 * trips;
    }
    return total;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", min_steps(n, c, a, b));
    free(a);
    free(b);
    return 0;
}
