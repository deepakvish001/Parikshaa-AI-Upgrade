#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* v;
    int size;
} List;

/* a with add on every value, followed by b with add on every value */
static List join(List a, long long add_a, List b, long long add_b) {
    List out;
    out.size = a.size + b.size;
    out.v = (long long*)malloc(sizeof(long long) * (out.size + 1));
    for (int k = 0; k < a.size; k++) out.v[k] = a.v[k] + add_a;
    for (int k = 0; k < b.size; k++) out.v[a.size + k] = b.v[k] + add_b;
    return out;
}

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}
long long count_routes(int h, int w, long long g[20][20], long long B) {
    int steps = h + w - 2;
    int mid = steps / 2;
    long long one = 0;
    List none = {&one, 0};
    List front[20], back[20], grown[20];
    for (int i = 0; i < h; i++) front[i] = back[i] = none;
    front[0].v = (long long*)malloc(sizeof(long long));
    front[0].v[0] = g[0][0];
    front[0].size = 1;
    for (int d = 1; d <= mid; d++) {
        for (int i = 0; i < h; i++) {
            grown[i] = none;
            if (i <= d && d - i < w) grown[i] = join(front[i], g[i][d - i], i > 0 ? front[i - 1] : none, g[i][d - i]);
        }
        for (int i = 0; i < h; i++) front[i] = grown[i];
    }
    back[h - 1].v = (long long*)calloc(1, sizeof(long long));
    back[h - 1].size = 1;
    for (int d = steps - 1; d >= mid; d--) {
        for (int i = 0; i < h; i++) {
            grown[i] = none;
            if (i <= d && d - i < w) {
                List down = i + 1 < h ? back[i + 1] : none;
                List right = d - i + 1 < w ? back[i] : none;
                grown[i] = join(down, i + 1 < h ? g[i + 1][d - i] : 0, right, d - i + 1 < w ? g[i][d - i + 1] : 0);
            }
        }
        for (int i = 0; i < h; i++) back[i] = grown[i];
    }
    long long total = 0;
    for (int i = 0; i < h; i++) {
        if (i > mid || mid - i >= w) continue;
        qsort(front[i].v, front[i].size, sizeof(long long), by_value);
        qsort(back[i].v, back[i].size, sizeof(long long), by_value);
        int j = back[i].size;
        for (int k = 0; k < front[i].size; k++) {
            while (j > 0 && front[i].v[k] + back[i].v[j - 1] > B) j--;
            total += j;
        }
    }
    return total;
}

int main(void) {
    int h, w;
    long long B, g[20][20];
    if (scanf("%d %d %lld", &h, &w, &B) != 3) return 0;
    for (int i = 0; i < h; i++)
        for (int j = 0; j < w; j++) scanf("%lld", &g[i][j]);
    printf("%lld\n", count_routes(h, w, g, B));
    return 0;
}
