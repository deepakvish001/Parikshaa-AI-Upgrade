#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, D;
long long LIMIT = 1;
int* WET; /* WET[i] is the number of wet slots among 1..i */

/* The number of wet slots from l to r. */
int scan(int l, int r) {
    if (++asked > LIMIT || l < 1 || l > r || r > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WET[r] - WET[l - 1];
}

static void search(int l, int r, int wet, int* found, int* size) {
    if (wet == 0) return;
    if (wet == r - l + 1) {
        for (int x = l; x <= r; x++) found[(*size)++] = x;
        return;
    }
    int mid = (l + r) / 2;
    int left = scan(l, mid);
    search(l, mid, left, found, size);
    search(mid + 1, r, wet - left, found, size);
}

/* Writes the wet slots into found in increasing order and returns how many there are. */
int wet_slots(int n, int* found) {
    int size = 0;
    search(1, n, scan(1, n), found, &size);
    return size;
}

int main(void) {
    if (scanf("%d %d", &N, &D) != 2) return 0;
    WET = (int*)calloc(N + 1, sizeof(int));
    for (int i = 0, x; i < D; i++) {
        scanf("%d", &x);
        WET[x] = 1;
    }
    for (int i = 1; i <= N; i++) WET[i] += WET[i - 1];
    for (long long size = 1; size < N; size *= 2) LIMIT += size < D ? size : D;
    int* found = (int*)calloc(N, sizeof(int));
    int size = wet_slots(N, found);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf("%d ", found[i]);
    if (size > 0) printf("\n");
    free(found);
    free(WET);
    return 0;
}
