#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

static int first_at_least(const long long* a, int n, long long key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* Ticket i goes from from[i] to to[i]. Return the largest number of return sets. */
int return_sets(int n, const int* from, const int* to) {
    long long* key = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) key[i] = from[i] * 10000000LL + to[i];
    qsort(key, n, sizeof(long long), by_value);
    int sets = 0;
    for (int i = 0, j; i < n; i = j) {
        for (j = i; j < n && key[j] == key[i]; j++) {}
        long long a = key[i] / 10000000LL, b = key[i] % 10000000LL;
        if (a > b) continue;
        long long back = b * 10000000LL + a;
        int other = first_at_least(key, n, back + 1) - first_at_least(key, n, back);
        sets += other < j - i ? other : j - i;
    }
    free(key);
    return sets;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%d\n", return_sets(n, from, to));
    free(from);
    free(to);
    return 0;
}
