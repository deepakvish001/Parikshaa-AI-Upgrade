#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}
/* pieces are ready at a[i] (n of them); a join takes 2..k pieces and d minutes */
long long earliest_minute(int n, int k, int d, const int* a) {
    /* new pieces finish in non-decreasing order, so a second queue replaces the heap */
    long long* first = (long long*)malloc(n * sizeof(long long));
    long long* made = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) first[i] = a[i];
    qsort(first, n, sizeof(long long), up);
    int at = 0, head = 0, tail = 0, left = n;
    int rest = (n - 1) % (k - 1);
    int take = rest ? rest + 1 : k;
    while (left > 1) {
        long long last = 0;
        for (int i = 0; i < take; i++) {
            if (at < n && (head == tail || first[at] <= made[head])) last = first[at++];
            else last = made[head++];
        }
        made[tail++] = last + d;
        left -= take - 1;
        take = k;
    }
    long long answer = tail ? made[tail - 1] : first[0];
    free(first);
    free(made);
    return answer;
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", earliest_minute(n, k, d, a));
    free(a);
    return 0;
}
