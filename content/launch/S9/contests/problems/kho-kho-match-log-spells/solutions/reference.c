#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct {
    int child[2];
    int top;
    int many;
} Node;
static Node* t;
static int used;
static void add_value(int value, int count, int ways) {
    int node = 1;
    for (int bit = 29; bit >= 0; bit--) {
        int b = (value >> bit) & 1;
        if (!t[node].child[b]) {
            t[used].top = -1;
            t[node].child[b] = used++;
        }
        node = t[node].child[b];
        if (count > t[node].top) {
            t[node].top = count;
            t[node].many = ways;
        } else if (count == t[node].top) {
            t[node].many = (int)(((long long)t[node].many + ways) % MOD);
        }
    }
}
static void take(int n, int* best, long long* total) {
    if (t[n].top > *best) {
        *best = t[n].top;
        *total = t[n].many;
    } else if (t[n].top == *best) {
        *total += t[n].many;
    }
}

/* Returns the largest number of spells and writes the number of ways. */
int best_spells(int n, const int* a, int K, int* ways_out) {
    t = (Node*)calloc(30 * (size_t)(n + 1) + 2, sizeof(Node));
    used = 2;
    add_value(0, 0, 1);
    int prefix = 0, count = 0, ways = 0;
    for (int i = 0; i < n; i++) {
        prefix ^= a[i];
        int best = -1;
        long long total = 0;
        int node = 1;
        for (int bit = 29; bit >= 0 && node; bit--) {
            int p = (prefix >> bit) & 1;
            if ((K >> bit) & 1) {
                node = t[node].child[p ^ 1];
            } else {
                int whole = t[node].child[p ^ 1];
                if (whole) take(whole, &best, &total);
                node = t[node].child[p];
            }
        }
        if (node) take(node, &best, &total);
        if (best >= 0) {
            count = best + 1;
            ways = (int)(total % MOD);
            add_value(prefix, count, ways);
        } else {
            count = 0;
            ways = 0;
        }
    }
    free(t);
    *ways_out = ways;
    return count;
}

int main(void) {
    int n, K;
    if (scanf("%d %d", &n, &K) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int ways;
    int count = best_spells(n, a, K, &ways);
    printf("%d %d\n", count, ways);
    free(a);
    return 0;
}
