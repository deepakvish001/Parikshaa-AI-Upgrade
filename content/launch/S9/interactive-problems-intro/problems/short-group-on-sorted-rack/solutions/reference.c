#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, K, J, S, LIMIT = 0;

/* The code of the carton in slot i (1 <= i <= N). Every call is counted. */
int ask(int i) {
    if (++asked > LIMIT || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    int t = i - 1, part = N % K, block;
    if (t < (long long)J * K) block = t / K;
    else if (t < (long long)J * K + part) block = J;
    else block = J + 1 + (t - J * K - part) / K;
    return 3 * block + 1 + (int)((long long)block * S % 3);
}

/* Returns the code with fewer than k cartons and writes its first slot. */
int short_run(int n, int k, int* first_slot) {
    int lo = 0, hi = (n + k - 1) / k - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (ask(mid * k + 1) != ask(mid * k + k)) hi = mid;
        else lo = mid + 1;
    }
    *first_slot = lo * k + 1;
    return ask(lo * k + 1);
}

int main(void) {
    if (scanf("%d %d %d %d", &N, &K, &J, &S) != 4) return 0;
    int groups = (N + K - 1) / K;
    while ((1LL << LIMIT) < groups) LIMIT++;
    LIMIT = 2 * LIMIT + 1;
    int slot;
    int code = short_run(N, K, &slot);
    printf("%d %d\n", code, slot);
    return 0;
}
