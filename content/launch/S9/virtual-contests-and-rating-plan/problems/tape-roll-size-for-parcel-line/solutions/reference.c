#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the tape for parcel i. Returns the smallest total and writes the smallest length. */
long long best_roll(int n, int F, int H, const int* a, int* chosen) {
    int total = 0, longest = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] > longest) longest = a[i];
    }
    int* last = (int*)calloc(total + 1, sizeof(int));
    for (int i = 0, done = 0; i < n; i++) {
        done += a[i];
        last[done] = done;
    }
    for (int x = 1; x <= total; x++)
        if (last[x - 1] > last[x]) last[x] = last[x - 1];
    long long best = -1;
    for (int length = longest; length <= total; length++) {
        int rolls = 1;
        for (int at = 0; at < total - length; at = last[at + length]) rolls++;
        long long cost = (long long)rolls * ((long long)length + F) + (long long)H * length;
        if (best < 0 || cost < best) {
            best = cost;
            *chosen = length;
        }
    }
    free(last);
    return best;
}

int main(void) {
    int n, F, H;
    if (scanf("%d %d %d", &n, &F, &H) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int chosen;
    long long best = best_roll(n, F, H, a, &chosen);
    printf("%lld %d\n", best, chosen);
    free(a);
    return 0;
}
