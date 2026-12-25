#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree_size;
static int *lead, *node; /* node: 0 nothing unused, -1 several rounds, else one round */

static int find_round(int v) {
    while (lead[v] != v) {
        lead[v] = lead[lead[v]];
        v = lead[v];
    }
    return v;
}

static void pull(int k) {
    int a = node[2 * k], b = node[2 * k + 1];
    if (!a) node[k] = b;
    else if (!b) node[k] = a;
    else if (a < 0 || b < 0 || find_round(a) != find_round(b)) node[k] = -1;
    else node[k] = a;
}

static int lowest(int k, int mine) {
    int label = node[k];
    if (!label || (label > 0 && find_round(label) == mine)) return 0;
    if (k >= tree_size) return k - tree_size;
    int found = lowest(2 * k, mine);
    if (!found) found = lowest(2 * k + 1, mine);
    if (!found) node[k] = mine;
    return found;
}

/* p[1..n] is the chart (index 0 unused). Change it into the new chart. */
void one_round(int n, int* p) {
    lead = (int*)calloc(n + 1, sizeof(int));
    int* open = (int*)calloc(n + 1, sizeof(int));
    int* where = (int*)calloc(n + 1, sizeof(int));
    int rounds = 0;
    for (int start = 1; start <= n; start++) {
        if (lead[start]) continue;
        rounds++;
        for (int at = start; !lead[at]; at = p[at]) {
            lead[at] = start;
            open[start]++;
        }
    }
    for (int i = 1; i <= n; i++) where[p[i]] = i;
    tree_size = 1;
    while (tree_size < n + 1) tree_size *= 2;
    node = (int*)calloc(2 * tree_size, sizeof(int));
    for (int v = 1; v <= n; v++) node[tree_size + v] = lead[v];
    for (int k = tree_size - 1; k >= 1; k--) pull(k);
    for (int i = 1; i <= n; i++) {
        int mine = find_round(i);
        if (rounds > 1) {
            int other = lowest(1, mine);
            if (other && (other < p[i] || open[mine] == 1)) {
                int j = where[other];
                p[j] = p[i];
                where[p[i]] = j;
                p[i] = other;
                int gone = find_round(other);
                lead[gone] = mine;
                open[mine] += open[gone];
                rounds--;
            }
        }
        open[mine]--;
        int k = tree_size + p[i];
        node[k] = 0;
        for (k /= 2; k; k /= 2) pull(k);
    }
    free(lead); free(node); free(open); free(where);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    one_round(n, p);
    for (int i = 1; i <= n; i++) printf("%d%c", p[i], i == n ? '\n' : ' ');
    free(p);
    return 0;
}
