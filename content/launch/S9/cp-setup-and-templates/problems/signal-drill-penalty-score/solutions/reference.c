#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int minute, drill, order; char result; } Attempt;

static int by_drill(const void* x, const void* y) {
    const Attempt* a = x;
    const Attempt* b = y;
    if (a->drill != b->drill) return a->drill < b->drill ? -1 : 1;
    return a->order - b->order;
}

/* one trainee: attempt i is minute[i], drill[i], result[i] ('P', 'F' or 'J'). Returns cleared, writes the penalty. */
int drill_score(long long f, int n, const int* minute, const int* drill, const char* result, long long* penalty) {
    Attempt* a = (Attempt*)malloc(n * sizeof(Attempt));
    for (int i = 0; i < n; i++) {
        a[i].minute = minute[i];
        a[i].drill = drill[i];
        a[i].order = i;
        a[i].result = result[i];
    }
    qsort(a, n, sizeof(Attempt), by_drill);
    int solved = 0, done = 0;
    long long total = 0, fails = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || a[i].drill != a[i - 1].drill) done = 0, fails = 0;
        if (done) continue;
        if (a[i].result == 'F') fails++;
        else if (a[i].result == 'P') {
            done = 1;
            solved++;
            total += a[i].minute + f * fails;
        }
    }
    free(a);
    *penalty = total;
    return solved;
}

int main(void) {
    static int minute[40000], drill[40000];
    static char result[40000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long f, penalty;
        if (scanf("%d %lld", &n, &f) != 2) return 0;
        for (int i = 0; i < n; i++) {
            char word[8];
            if (scanf("%d %d %7s", &minute[i], &drill[i], word) != 3) return 0;
            result[i] = word[0];
        }
        int solved = drill_score(f, n, minute, drill, result, &penalty);
        printf("%d %lld\n", solved, penalty);
    }
    return 0;
}
