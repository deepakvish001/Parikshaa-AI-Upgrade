#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the tag of shelf i, 1-indexed. Returns the fewest swaps. */
int fewest_swaps(int n, int s, const int* p) {
    char* seen = (char*)calloc(n + 1, 1);
    int* copies = (int*)calloc(n + 1, sizeof(int));
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;
        }
        copies[length]++;
    }
    int total = 0, m = 0;
    for (int length = n; length >= 1; length--)
        for (int c = 0; c < copies[length] && total < s; c++) total += length, m++;
    int* least = (int*)malloc((s + 1) * sizeof(int));
    for (int v = 1; v <= s; v++) least[v] = n + 1;
    least[0] = 0;
    for (int length = 1; length <= s; length++) {
        int left = copies[length];
        for (int pack = 1; left > 0; pack *= 2) {
            int take = pack < left ? pack : left;
            left -= take;
            long long weight = 1LL * take * length;
            for (long long v = s; v >= weight; v--)
                if (least[v - weight] + take < least[v]) least[v] = least[v - weight] + take;
        }
    }
    int answer = least[s] <= m ? m - 1 : m;
    free(seen); free(copies); free(least);
    return answer;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", fewest_swaps(n, s, p));
    free(p);
    return 0;
}
