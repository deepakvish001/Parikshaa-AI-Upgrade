#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the single digit (1..9). */
int strip_digit(long long L, long long R) {
    long long ends = (L % 9 + R % 9) % 9;
    long long many = (R - L + 1) % 9;
    int rest = (int)(ends * many * 5 % 9);
    return rest ? rest : 9;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long L, R;
        scanf("%lld %lld", &L, &R);
        printf("%d\n", strip_digit(L, R));
    }
    return 0;
}
