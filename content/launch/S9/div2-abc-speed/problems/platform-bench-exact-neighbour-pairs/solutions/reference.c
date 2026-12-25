#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into out (room for n + 1) a plan with k ones and p neighbour pairs, or "-1". */
void seat_plan(int n, int k, int p, char* out) {
    if (k == 0 ? p != 0 : (p > k - 1 || k + (k - p - 1) > n)) {
        strcpy(out, "-1");
        return;
    }
    memset(out, '0', (size_t)n);
    out[n] = '\0';
    if (k == 0) return;
    int at = 0;
    for (int i = 0; i <= p; i++) out[at++] = '1';
    for (int i = 0; i < k - p - 1; i++) {
        at++;
        out[at++] = '1';
    }
}

int main(void) {
    int n, k, p;
    if (scanf("%d %d %d", &n, &k, &p) != 3) return 0;
    char* out = (char*)malloc((size_t)n + 3);
    seat_plan(n, k, p, out);
    puts(out);
    free(out);
    return 0;
}
