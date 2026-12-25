#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the run number (from 1) and writes how many runs share its speed. */
int fastest_train(int n, const long long* dist, const long long* secs, int* shared) {
    int best = 0, same = 0;
    for (int i = 0; i < n; i++) {
        long long left = dist[i] * secs[best];
        long long right = dist[best] * secs[i];
        if (left > right) {
            best = i;
            same = 1;
        } else if (left == right) {
            same++;
        }
    }
    *shared = same;
    return best + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* dist = (long long*)malloc(n * sizeof(long long));
    long long* secs = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &dist[i], &secs[i]);
    int same;
    int run = fastest_train(n, dist, secs, &same);
    printf("%d %d\n", run, same);
    free(dist);
    free(secs);
    return 0;
}
