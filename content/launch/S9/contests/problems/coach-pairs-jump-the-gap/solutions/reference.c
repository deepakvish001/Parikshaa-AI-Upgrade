#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of good stretches. */
long long count_stretches(const char* s, const char* t) {
    int n = strlen(s), m = strlen(t), c = 0, k = 0;
    int* z = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) if (s[i] == '0') z[c++] = i;
    for (int i = 0; i < m; i++) if (t[i] == '0') y[k++] = i;
    long long total = 0;
    if (k == 0) {
        int run = 0;
        for (int i = 0; i < n; i++) {
            run = s[i] == '1' ? run + 1 : 0;
            if (run >= m) total++;
        }
        free(z);
        free(y);
        return total;
    }
    int w = k - 1, found = 0;
    int* want = (int*)calloc(k, sizeof(int));
    int* fail = (int*)calloc(k, sizeof(int));
    int* good = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < w; i++) want[i] = (y[i + 1] - y[i]) & 1;
    for (int i = 1, q = 0; i < w; i++) {
        while (q && want[i] != want[q]) q = fail[q - 1];
        if (want[i] == want[q]) q++;
        fail[i] = q;
    }
    for (int i = 0, q = 0; w && i + 1 < c; i++) {
        int bit = (z[i + 1] - z[i]) & 1;
        while (q && (q == w || want[q] != bit)) q = fail[q - 1];
        if (want[q] == bit) q++;
        if (q == w) good[found++] = i - k + 2;
    }
    if (k == 1) for (int j = 0; j < c; j++) good[found++] = j;
    for (int g = 0; g < found; g++) {
        int j = good[g];
        int before = j > 0 ? z[j - 1] : -1;
        int after = j + k < c ? z[j + k] : n;
        int low = z[j + k - 1] - m + 1;
        if (before + 1 > low) low = before + 1;
        int high = after - m;
        if (z[j] < high) high = z[j];
        int first = low + ((low - z[j] + y[0]) & 1);
        if (first <= high) total += (high - first) / 2 + 1;
    }
    free(z);
    free(y);
    free(want);
    free(fail);
    free(good);
    return total;
}

int main(void) {
    static char s[200005], t[200005];
    if (scanf("%200000s %200000s", s, t) != 2) return 0;
    printf("%lld\n", count_stretches(s, t));
    return 0;
}
