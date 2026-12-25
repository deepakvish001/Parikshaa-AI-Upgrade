#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* case i: b[i] and c[i] in minutes after midnight, d[i] minutes of pass. Write out[i]. */
void pass_left(int t, const int* b, const int* c, const int* d, int* out) {
    for (int i = 0; i < t; i++) {
        int used = (c[i] - b[i] + 1440) % 1440;
        out[i] = used <= d[i] ? d[i] - used : -1;
    }
}

int main(void) {
    static int b[10000], c[10000], d[10000], out[10000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        int h1, m1, h2, m2;
        if (scanf("%d:%d %d:%d %d", &h1, &m1, &h2, &m2, &d[i]) != 5) return 0;
        b[i] = h1 * 60 + m1;
        c[i] = h2 * 60 + m2;
    }
    pass_left(t, b, c, d, out);
    for (int i = 0; i < t; i++) printf("%d\n", out[i]);
    return 0;
}
