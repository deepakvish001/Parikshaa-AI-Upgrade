#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays are 0-based: athlete i has bib i + 1. Write the winners' bibs into found and return how many. */
int can_still_win(int n, const int* b, const int* c, const int* m, int* found) {
    int lead = 0, total = 0;
    for (int i = 1; i < n; i++)
        if (b[i] > b[lead] || (b[i] == b[lead] && c[i] > c[lead])) lead = i;
    for (int i = 0; i < n; i++) {
        int first = b[i], second = c[i] > m[i] ? c[i] : m[i];
        if (m[i] >= b[i]) {
            first = m[i];
            second = b[i];
        }
        int diff = first != b[lead] ? first - b[lead] : second - c[lead];
        if (i == lead || diff > 0 || (diff == 0 && i < lead)) found[total++] = i + 1;
    }
    return total;
}

int main(void) {
    static int b[100005], c[100005], m[100005], found[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &b[i], &c[i], &m[i]);
    int total = can_still_win(n, b, c, m, found);
    printf("%d\n", total);
    for (int i = 0; i < total; i++) printf("%d%c", found[i], i + 1 < total ? ' ' : '\n');
    return 0;
}
