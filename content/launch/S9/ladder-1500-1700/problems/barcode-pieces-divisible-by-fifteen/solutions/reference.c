#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_pieces(const char* s) {
    long long seen[3] = {1, 0, 0};
    int r = 0;
    long long total = 0;
    for (int i = 0; s[i]; i++) {
        r = (r + (s[i] - '0')) % 3;
        if (s[i] == '0' || s[i] == '5') total += seen[r];
        seen[r]++;
    }
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", count_pieces(s));
    return 0;
}
