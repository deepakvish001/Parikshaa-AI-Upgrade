#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* chart is made of '.' (free) and 'X'. Returns the count of choices and writes the smallest first berth or -1. */
int family_spots(const char* chart, int n, int c, int k, int* first) {
    int run = 0, total = 0;
    *first = -1;
    for (int i = 0; i < n; i++) {
        if (i % c == 0) run = 0;
        run = chart[i] == '.' ? run + 1 : 0;
        if (run >= k) {
            total++;
            if (*first == -1) *first = i - k + 2;
        }
    }
    return total;
}

int main(void) {
    int n, c, k, first;
    if (scanf("%d %d %d", &n, &c, &k) != 3) return 0;
    char* chart = (char*)malloc((size_t)n + 1);
    scanf("%s", chart);
    int total = family_spots(chart, n, c, k, &first);
    printf("%d %d\n", total, first);
    free(chart);
    return 0;
}
