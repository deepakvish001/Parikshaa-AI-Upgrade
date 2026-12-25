#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p and c are 1-indexed. Returns the nights modulo 1000000007. */
long long same_look(int n, const int* p, const int* c) {
    int* small = (int*)calloc(n + 1, sizeof(int));
    int* best = (int*)calloc(n + 1, sizeof(int));
    int* word = (int*)calloc(n + 1, sizeof(int));
    int* fail = (int*)calloc(n + 1, sizeof(int));
    char* seen = (char*)calloc(n + 1, 1);
    for (int d = 2; d <= n; d++)
        if (!small[d])
            for (int m = d; m <= n; m += d)
                if (!small[m]) small[m] = d;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int len = 0, k = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            word[len++] = c[at];
        }
        fail[0] = 0;
        for (int i = 1; i < len; i++) {
            while (k && word[i] != word[k]) k = fail[k - 1];
            if (word[i] == word[k]) k++;
            fail[i] = k;
        }
        int period = len - fail[len - 1];
        if (len % period) period = len;
        while (period > 1) {
            int q = small[period], power = 1;
            while (period % q == 0) period /= q, power *= q;
            if (power > best[q]) best[q] = power;
        }
    }
    long long answer = 1;
    for (int i = 0; i <= n; i++)
        if (best[i] > 1) answer = answer * best[i] % 1000000007LL;
    free(small); free(best); free(word); free(fail); free(seen);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* c = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    printf("%lld\n", same_look(n, p, c));
    free(p); free(c);
    return 0;
}
