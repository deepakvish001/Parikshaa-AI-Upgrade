#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long solve_pair(long long d1, long long len1, long long d2, long long len2) {
    long long g = len1, rest = len2, x0 = 1, x1 = 0;
    while (rest) {
        long long k = g / rest, t = g - k * rest;
        g = rest;
        rest = t;
        t = x0 - k * x1;
        x0 = x1;
        x1 = t;
    }
    if ((d2 - d1) % g) return -1;
    long long step = len2 / g;
    long long k = (d2 - d1) / g % step * (x0 % step) % step;
    if (k < 0) k += step;
    return d1 + len1 * k;
}

/* p is 1-indexed; asks holds q rows of a, x, b, y. Writes q nights into out. */
void meeting_nights(int n, const int* p, int q, const int* asks, long long* out) {
    int* cycle = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int number = 0;
    for (int start = 1; start <= n; start++) {
        if (cycle[start]) continue;
        number++;
        int length = 0;
        for (int at = start; !cycle[at]; at = p[at]) {
            cycle[at] = number;
            place[at] = length;
            length++;
        }
        size[number] = length;
    }
    for (int j = 0; j < q; j++) {
        int a = asks[4 * j], x = asks[4 * j + 1], b = asks[4 * j + 2], y = asks[4 * j + 3];
        if (cycle[a] != cycle[x] || cycle[b] != cycle[y]) {
            out[j] = -1;
            continue;
        }
        int len1 = size[cycle[a]], len2 = size[cycle[b]];
        out[j] = solve_pair((place[x] - place[a] + len1) % len1, len1, (place[y] - place[b] + len2) % len2, len2);
    }
    free(cycle); free(place); free(size);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    int* asks = (int*)calloc(4 * q, sizeof(int));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &asks[i]);
    long long* out = (long long*)calloc(q, sizeof(long long));
    meeting_nights(n, p, q, asks, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    free(p); free(asks); free(out);
    return 0;
}
