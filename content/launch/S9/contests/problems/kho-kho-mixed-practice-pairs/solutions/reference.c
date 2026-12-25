#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_pairs(int n, const int* school, const int* village) {
    int* by_school = (int*)calloc(1001, sizeof(int));
    int* by_village = (int*)calloc(1001, sizeof(int));
    int* by_both = (int*)calloc(1001 * 1001, sizeof(int));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int s = school[i], v = village[i];
        int key = s * 1001 + v;
        total += i - by_school[s] - by_village[v] + by_both[key];
        by_school[s]++;
        by_village[v]++;
        by_both[key]++;
    }
    free(by_school);
    free(by_village);
    free(by_both);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* school = (int*)malloc(n * sizeof(int));
    int* village = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &school[i], &village[i]);
    printf("%lld\n", count_pairs(n, school, village));
    free(school);
    free(village);
    return 0;
}
