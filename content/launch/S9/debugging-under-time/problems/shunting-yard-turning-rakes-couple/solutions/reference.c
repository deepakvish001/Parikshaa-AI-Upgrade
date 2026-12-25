#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void link_to(int* near, int x, int y) {
    near[2 * x + (near[2 * x] ? 1 : 0)] = y;
}

/* at[i] is the track of wagon i + 1; cmds holds type a b. Writes the answers and returns how many. */
int run_yard(int n, int k, const int* at, int q, const int* cmds, int* answers) {
    int* near = (int*)calloc(2 * (n + 1), sizeof(int));
    int* front = (int*)calloc(k + 1, sizeof(int));
    int* back = (int*)calloc(k + 1, sizeof(int));
    int count = 0;
    for (int wagon = 1; wagon <= n; wagon++) {
        int t = at[wagon - 1];
        if (front[t]) {
            link_to(near, back[t], wagon);
            link_to(near, wagon, back[t]);
        } else {
            front[t] = wagon;
        }
        back[t] = wagon;
    }
    for (int i = 0; i < q; i++) {
        int kind = cmds[3 * i], a = cmds[3 * i + 1], b = cmds[3 * i + 2];
        if (kind == 1) {
            if (!front[a]) continue;
            if (front[b]) {
                link_to(near, back[b], front[a]);
                link_to(near, front[a], back[b]);
            } else {
                front[b] = front[a];
            }
            back[b] = back[a];
            front[a] = 0;
            back[a] = 0;
        } else if (kind == 2) {
            int old = front[a];
            front[a] = back[a];
            back[a] = old;
        } else {
            int x = front[a];
            answers[count++] = x;
            if (!x) continue;
            int y = near[2 * x] ? near[2 * x] : near[2 * x + 1];
            if (y) near[2 * y + (near[2 * y] == x ? 0 : 1)] = 0;
            else back[a] = 0;
            front[a] = y;
        }
    }
    free(near);
    free(front);
    free(back);
    return count;
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* at = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &at[i]);
    int* cmds = (int*)calloc(3 * q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &cmds[3 * i], &cmds[3 * i + 1]);
        if (cmds[3 * i] == 1) scanf("%d", &cmds[3 * i + 2]);
    }
    int* answers = (int*)malloc(q * sizeof(int));
    int count = run_yard(n, k, at, q, cmds, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    free(at);
    free(cmds);
    free(answers);
    return 0;
}
