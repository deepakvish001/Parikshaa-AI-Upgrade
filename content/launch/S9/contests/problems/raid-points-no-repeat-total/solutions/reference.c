#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes n targets into sheet and returns 1, or returns 0 when there is no sheet. */
int build_sheet(int n, long long k, long long s, long long* sheet) {
    if (k == 1) {
        sheet[0] = 1;
        return n == 1 && s == 1;
    }
    long long low = n + n / 2, total = (long long)n * (k + 1);
    if (s < low || s > total - low) return 0;
    int mirrored = 2 * s > total;
    if (mirrored) s = total - s;
    for (int i = 0; i < n; i++) sheet[i] = 1 + i % 2;
    long long extra = s - low;
    for (int start = 1; start >= 0; start--)
        for (int i = start; i < n; i += 2) {
            long long add = extra < k - 2 ? extra : k - 2;
            sheet[i] += add;
            extra -= add;
        }
    if (mirrored)
        for (int i = 0; i < n; i++) sheet[i] = k + 1 - sheet[i];
    return 1;
}

int main(void) {
    int n;
    long long k, s;
    if (scanf("%d %lld %lld", &n, &k, &s) != 3) return 0;
    long long* sheet = (long long*)malloc(n * sizeof(long long));
    if (!build_sheet(n, k, s, sheet)) printf("-1\n");
    else
        for (int i = 0; i < n; i++) printf("%lld%c", sheet[i], i + 1 < n ? ' ' : '\n');
    free(sheet);
    return 0;
}
