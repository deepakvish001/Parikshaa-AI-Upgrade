#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_moves(const char* s, const char* t) {
    long long total = 0;
    int n = strlen(s);
    for (int side = 0; side < 2; side++) {
        int j = side;
        for (int i = side; i < n; i += 2) {
            if (s[i] == '.') continue;
            while (j < n && t[j] == '.') j += 2;
            if (j >= n || s[i] != t[j]) return -1;
            total += abs(i - j) / 2;
            j += 2;
        }
        while (j < n && t[j] == '.') j += 2;
        if (j < n) return -1;
    }
    return total;
}

int main(void) {
    static char s[200005], t[200005];
    if (scanf("%200000s %200000s", s, t) != 2) return 0;
    printf("%lld\n", fewest_moves(s, t));
    return 0;
}
