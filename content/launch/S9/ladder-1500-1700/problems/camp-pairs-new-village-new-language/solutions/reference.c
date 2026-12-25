#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static long long equal_pairs(long long* keys, int n) {
    qsort(keys, n, sizeof(long long), by_value);
    long long total = 0, run = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && keys[i] == keys[i - 1]) ? run + 1 : 0;
        total += run;
    }
    return total;
}

long long count_pairs(int n, const int* village, const int* lang) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    long long total = (long long)n * (n - 1) / 2;
    for (int i = 0; i < n; i++) keys[i] = village[i];
    total -= equal_pairs(keys, n);
    for (int i = 0; i < n; i++) keys[i] = lang[i];
    total -= equal_pairs(keys, n);
    for (int i = 0; i < n; i++) keys[i] = ((long long)village[i] << 30) | lang[i];
    total += equal_pairs(keys, n);
    free(keys);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* village = (int*)malloc(n * sizeof(int));
    int* lang = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &village[i]);
    for (int i = 0; i < n; i++) scanf("%d", &lang[i]);
    printf("%lld\n", count_pairs(n, village, lang));
    free(village);
    free(lang);
    return 0;
}
