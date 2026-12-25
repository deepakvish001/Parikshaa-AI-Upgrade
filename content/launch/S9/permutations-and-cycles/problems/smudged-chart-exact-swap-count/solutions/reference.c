#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is given for i = 1..n (0 = smudged). Write 1 or 0 for ms[j] into answer[j]. */
void can_finish(int n, const int* p, int q, const int* ms, int* answer) {
    char* used = (char*)calloc(n + 1, 1);
    char* done = (char*)calloc(n + 1, 1);
    int holes = 0;
    for (int i = 1; i <= n; i++) {
        used[p[i]] = 1;
        if (p[i] == 0) holes++;
    }
    for (int head = 1; head <= n; head++) {
        if (used[head]) continue;
        for (int at = head; at != 0; at = p[at]) done[at] = 1;
    }
    int closed = 0;
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        for (int at = start; !done[at]; at = p[at]) done[at] = 1;
        closed++;
    }
    int least = n - closed - holes;
    for (int j = 0; j < q; j++) {
        answer[j] = ms[j] >= least && (holes >= 2 || (ms[j] - least) % 2 == 0);
    }
    free(used);
    free(done);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* ms = (int*)calloc(q, sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int j = 0; j < q; j++) scanf("%d", &ms[j]);
    can_finish(n, p, q, ms, answer);
    for (int j = 0; j < q; j++) printf("%d ", answer[j]);
    printf("\n");
    free(p);
    free(ms);
    free(answer);
    return 0;
}
