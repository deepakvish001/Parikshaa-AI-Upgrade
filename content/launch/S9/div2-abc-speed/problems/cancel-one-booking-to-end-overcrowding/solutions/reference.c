#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Booking i + 1 carries people[i] from from[i] to to[i]. Return its number, 0 or -1. */
int booking_to_cancel(int n, int m, long long c, const int* from, const int* to, const int* people) {
    long long* change = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < m; i++) {
        change[from[i]] += people[i];
        change[to[i]] -= people[i];
    }
    long long load = 0, excess = 0;
    int first = 0, last = 0;
    for (int leg = 1; leg < n; leg++) {
        load += change[leg];
        if (load > c) {
            if (!first) first = leg;
            last = leg;
            if (load - c > excess) excess = load - c;
        }
    }
    free(change);
    if (!first) return 0;
    int best = -1;
    for (int i = 0; i < m; i++) {
        if (from[i] <= first && to[i] > last && people[i] >= excess) {
            if (best == -1 || people[i] < people[best - 1]) best = i + 1;
        }
    }
    return best;
}

int main(void) {
    int n, m;
    long long c;
    if (scanf("%d %d %lld", &n, &m, &c) != 3) return 0;
    int* from = (int*)malloc(m * sizeof(int));
    int* to = (int*)malloc(m * sizeof(int));
    int* people = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &from[i], &to[i], &people[i]);
    printf("%d\n", booking_to_cancel(n, m, c, from, to, people));
    free(from);
    free(to);
    free(people);
    return 0;
}
