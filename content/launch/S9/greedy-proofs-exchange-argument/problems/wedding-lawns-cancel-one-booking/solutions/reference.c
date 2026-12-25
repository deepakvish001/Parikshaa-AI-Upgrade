#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Returns the number of lawns and writes the number of bookings that give it. */
int cancel_one(int n, const int* s, const int* e, int* ways) {
    long long* events = malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        events[2 * i] = 2LL * s[i] + 1;
        events[2 * i + 1] = 2LL * e[i];
    }
    qsort(events, 2 * n, sizeof(long long), by_value);
    int running = 0, peak = 0;
    long long first = 0, last = 0;
    for (int k = 0; k < 2 * n; k++) {
        int step = events[k] % 2 == 1 ? 1 : -1;
        running += step;
        if (running > peak) {
            peak = running;
            first = events[k] / 2;
            last = events[k + 1] / 2;
        } else if (running == peak && step == 1) {
            last = events[k + 1] / 2;
        }
    }
    free(events);
    int covering = 0;
    for (int i = 0; i < n; i++)
        if (s[i] <= first && e[i] >= last) covering++;
    *ways = covering ? covering : n;
    return covering ? peak - 1 : peak;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = malloc(n * sizeof(int));
    int* e = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    int ways;
    int lawns = cancel_one(n, s, e, &ways);
    printf("%d %d\n", lawns, ways);
    return 0;
}
