#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min_swaps(int n, const int* to, const int* urgent, int k) {
    char* hot = (char*)calloc(n + 1, 1);
    char* seen = (char*)calloc(n + 1, 1);
    for (int i = 0; i < k; i++) hot[urgent[i]] = 1;
    int total = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int bed = start, length = 0, c = 0;
        while (!seen[bed]) {
            seen[bed] = 1;
            length++;
            c += hot[bed];
            bed = to[bed - 1];
        }
        total += c < length - 1 ? c : length - 1;
    }
    free(hot);
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* to = (int*)malloc(n * sizeof(int));
    int* urgent = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &to[i]);
    for (int i = 0; i < k; i++) scanf("%d", &urgent[i]);
    printf("%d\n", min_swaps(n, to, urgent, k));
    free(to);
    free(urgent);
    return 0;
}
