#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { LIMIT = 30001 };
static int par[LIMIT], dep[LIMIT], top_[LIMIT];

static int lowest(int u, int v) {
    while (top_[u] != top_[v]) {
        if (dep[top_[u]] < dep[top_[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        u = par[top_[u]];
    }
    return dep[u] < dep[v] ? u : v;
}

static int apart(int u, int v) { return dep[u] + dep[v] - 2 * dep[lowest(u, v)]; }

static int projection(int a, int b, int c) {
    int best = lowest(a, b), x = lowest(a, c), y = lowest(b, c);
    if (dep[x] > dep[best]) best = x;
    if (dep[y] > dep[best]) best = y;
    return best;
}

/* track j joins u[j] and v[j]; query i is ask[4i..4i+3]. Write one answer a query into out. */
void meetings(int n, const int* u, const int* v, int q, const int* ask, int* out) {
    static int first[LIMIT], link[2 * LIMIT], to[2 * LIMIT], order[LIMIT], weight[LIMIT], heavy[LIMIT];
    int size = 0;
    for (int j = 0; j < n - 1; j++) {
        to[++size] = v[j];
        link[size] = first[u[j]];
        first[u[j]] = size;
        to[++size] = u[j];
        link[size] = first[v[j]];
        first[v[j]] = size;
    }
    order[0] = 1;
    top_[1] = 1;
    for (int i = 0, end = 1; i < end; i++) {
        int x = order[i];
        for (int k = first[x]; k > 0; k = link[k])
            if (to[k] != par[x]) {
                par[to[k]] = x;
                dep[to[k]] = dep[x] + 1;
                order[end++] = to[k];
            }
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = par[x];
        weight[x]++;
        weight[p] += weight[x];
        if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
    }
    for (int i = 1; i < n; i++) {
        int x = order[i];
        top_[x] = heavy[par[x]] == x ? top_[par[x]] : x;
    }
    for (int i = 0; i < q; i++) {
        int a = ask[4 * i], b = ask[4 * i + 1], c = ask[4 * i + 2], d = ask[4 * i + 3];
        int x = projection(a, b, c), y = projection(a, b, d);
        out[i] = -1;
        if (apart(c, x) + apart(x, d) == apart(c, d)) {
            int p = apart(a, x), s = apart(c, x), r = apart(a, y);
            if (p <= r) {
                if (p == s) out[i] = 2 * p;
            } else if (p - s >= 0 && p - s <= 2 * (p - r)) {
                out[i] = p + s;
            }
        }
    }
}

int main(void) {
    static int u[30000], v[30000], ask[60000], out[15000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int j = 0; j < n - 1; j++) scanf("%d %d", &u[j], &v[j]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &ask[i]);
    meetings(n, u, v, q, ask, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
