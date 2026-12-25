#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* sorted sums of the valid sets of an arc of m shelves; group = 2 * first taken + last taken */
static void arc_sums(const long long* w, int m, long long* groups[4], int sizes[4]) {
    for (int g = 0; g < 4; g++) {
        groups[g] = (long long*)malloc(sizeof(long long));
        sizes[g] = 0;
    }
    groups[0][0] = 0;
    groups[3][0] = w[0];
    sizes[0] = sizes[3] = 1;
    for (int p = 1; p < m; p++) {
        for (int first = 0; first < 2; first++) {
            long long* off = groups[2 * first];
            long long* on = groups[2 * first + 1];
            int no = sizes[2 * first], ny = sizes[2 * first + 1];
            long long* skipped = (long long*)malloc(sizeof(long long) * (no + ny + 1));
            long long* taken = (long long*)malloc(sizeof(long long) * (no + 1));
            int a = 0, b = 0;
            for (int k = 0; k < no + ny; k++) {
                if (b >= ny || (a < no && off[a] <= on[b])) skipped[k] = off[a++];
                else skipped[k] = on[b++];
            }
            for (int k = 0; k < no; k++) taken[k] = off[k] + w[p];
            free(off);
            free(on);
            groups[2 * first] = skipped;
            groups[2 * first + 1] = taken;
            sizes[2 * first] = no + ny;
            sizes[2 * first + 1] = no;
        }
    }
}
long long best_load(int n, const long long* w, long long c) {
    long long *left[4], *right[4];
    int ls[4], rs[4];
    int half = n / 2;
    arc_sums(w, half, left, ls);
    arc_sums(w + half, n - half, right, rs);
    long long best = 0;
    for (int L = 0; L < 4; L++) {
        for (int R = 0; R < 4; R++) {
            if (((L & 1) && (R >> 1)) || ((R & 1) && (L >> 1))) continue;
            int j = rs[R] - 1;
            for (int i = 0; i < ls[L]; i++) {
                while (j >= 0 && left[L][i] + right[R][j] > c) j--;
                if (j < 0) break;
                if (left[L][i] + right[R][j] > best) best = left[L][i] + right[R][j];
            }
        }
    }
    for (int g = 0; g < 4; g++) {
        free(left[g]);
        free(right[g]);
    }
    return best;
}

int main(void) {
    int n;
    long long c, w[64];
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", best_load(n, w, c));
    return 0;
}
