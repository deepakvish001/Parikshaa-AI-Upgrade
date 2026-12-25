#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long w, r, s;
} Group;

/* every group of the pahalwans in [low, high), in increasing order of weight */
static Group* groups(int low, int high, const long long* weight, const long long* rotis, const long long* strength) {
    Group* out = (Group*)calloc(1, sizeof(Group));
    int len = 1;
    for (int i = low; i < high; i++) {
        Group* merged = (Group*)malloc(2 * len * sizeof(Group));
        int a = 0, b = 0;
        for (int k = 0; k < 2 * len; k++) {
            if (b >= len || (a < len && out[a].w <= out[b].w + weight[i])) {
                merged[k] = out[a++];
            } else {
                merged[k] = out[b++];
                merged[k].w += weight[i];
                merged[k].r += rotis[i];
                merged[k].s += strength[i];
            }
        }
        free(out);
        out = merged;
        len *= 2;
    }
    return out;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int below(const long long* keys, int n, long long limit) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (keys[mid] <= limit) low = mid + 1;
        else high = mid;
    }
    return low;
}

long long best_strength(int n, long long W, long long R, const long long* weight, const long long* rotis, const long long* strength) {
    Group* left = groups(0, n / 2, weight, rotis, strength);
    Group* right = groups(n / 2, n, weight, rotis, strength);
    int count_left = 1 << (n / 2), size = 1 << (n - n / 2), added = 0;
    long long* keys = (long long*)malloc(size * sizeof(long long));
    for (int i = 0; i < size; i++) keys[i] = right[i].r;
    qsort(keys, size, sizeof(long long), by_value);
    long long* tree = (long long*)calloc(size + 1, sizeof(long long));
    long long best = 0;
    for (int k = count_left - 1; k >= 0; k--) {
        Group g = left[k];
        if (g.w > W || g.r > R) continue;
        while (added < size && right[added].w <= W - g.w) {
            for (int i = below(keys, size, right[added].r - 1) + 1; i <= size; i += i & -i)
                if (tree[i] < right[added].s) tree[i] = right[added].s;
            added++;
        }
        long long extra = 0;
        for (int i = below(keys, size, R - g.r); i > 0; i &= i - 1)
            if (tree[i] > extra) extra = tree[i];
        if (g.s + extra > best) best = g.s + extra;
    }
    free(left);
    free(right);
    free(keys);
    free(tree);
    return best;
}

int main(void) {
    int n;
    long long W, R;
    if (scanf("%d %lld %lld", &n, &W, &R) != 3) return 0;
    long long weight[40], rotis[40], strength[40];
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &weight[i], &rotis[i], &strength[i]);
    printf("%lld\n", best_strength(n, W, R, weight, rotis, strength));
    return 0;
}
