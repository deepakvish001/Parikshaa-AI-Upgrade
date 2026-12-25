#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_long(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int first_at_least(const long long* key, int low, int high, long long wanted) {
    while (low < high) {
        int mid = (low + high) / 2;
        if (key[mid] < wanted) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Pairs of positions in the sorted list whose keys differ by exactly d. */
static long long pairs_apart(const long long* key, int n, long long d) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int low = first_at_least(key, i + 1, n, key[i] + d);
        int high = first_at_least(key, low, n, key[i] + d + 1);
        total += high - low;
    }
    return total;
}

/* Count pairs from different coaches whose berth numbers differ by exactly d. */
long long friend_pairs(int n, int d, const int* coach, const int* berth) {
    long long* all = (long long*)malloc(n * sizeof(long long));
    long long* inside = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        all[i] = berth[i];
        inside[i] = (long long)coach[i] * 4294967296LL + berth[i];
    }
    qsort(all, n, sizeof(long long), compare_long);
    qsort(inside, n, sizeof(long long), compare_long);
    long long total = pairs_apart(all, n, d) - pairs_apart(inside, n, d);
    free(all);
    free(inside);
    return total;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* coach = (int*)malloc(n * sizeof(int));
    int* berth = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &coach[i], &berth[i]);
    printf("%lld\n", friend_pairs(n, d, coach, berth));
    free(coach);
    free(berth);
    return 0;
}
