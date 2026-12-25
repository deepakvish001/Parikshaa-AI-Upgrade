#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest gcd(a[i], a[j]) * (j - i) over pairs i < j. */
long long best_score(int n, const int* a) {
    int top = 0;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    int* first = (int*)malloc((top + 1) * sizeof(int));
    int* last = (int*)malloc((top + 1) * sizeof(int));
    for (int d = 0; d <= top; d++) {
        first[d] = n;
        last[d] = -1;
    }
    for (int i = 0; i < n; i++) {
        if (first[a[i]] == n) first[a[i]] = i;
        last[a[i]] = i;
    }
    long long best = 0;
    for (int d = 1; d <= top; d++) {
        int low = n, high = -1;
        for (int m = d; m <= top; m += d) {
            if (first[m] < low) low = first[m];
            if (last[m] > high) high = last[m];
        }
        if ((long long)d * (high - low) > best) best = (long long)d * (high - low);
    }
    free(first);
    free(last);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_score(n, a));
    free(a);
    return 0;
}
