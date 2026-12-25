#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* worker i has type kind[i] ('P' or 'S') and starts at (r[i], c[i]). Returns the number of pairs. */
long long meeting_pairs(int k, const char* kind, const int* r, const int* c) {
    long long group[6] = {0, 0, 0, 0, 0, 0};
    long long porters = 0, sweepers = 0, total = 0;
    for (int i = 0; i < k; i++) {
        int key;
        if (kind[i] == 'P') {
            key = (r[i] + c[i]) % 2;
            total += group[key] + sweepers;
            porters++;
        } else {
            key = 2 + 2 * (r[i] % 2) + c[i] % 2;
            total += group[key] + porters;
            sweepers++;
        }
        group[key]++;
    }
    return total;
}

int main(void) {
    int rows, cols, k;
    if (scanf("%d %d %d", &rows, &cols, &k) != 3) return 0;
    char* kind = (char*)malloc(k);
    int* r = (int*)malloc(k * sizeof(int));
    int* c = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf(" %c %d %d", &kind[i], &r[i], &c[i]);
    printf("%lld\n", meeting_pairs(k, kind, r, c));
    free(kind);
    free(r);
    free(c);
    return 0;
}
