#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE 10000
#define LIMBS 200

static int big_mod(const int* a, int m) {
    long long r = 0;
    for (int i = LIMBS - 1; i >= 0; i--) r = (r * BASE + a[i]) % m;
    return (int)r;
}

static void add_times(int* a, const int* b, int f) {
    long long carry = 0;
    for (int i = 0; i < LIMBS; i++) {
        long long v = a[i] + carry + (long long)b[i] * f;
        a[i] = (int)(v % BASE);
        carry = v / BASE;
    }
}
/* p[i] (0-based) is where the athlete on spot i runs. Write the number of whistles, or -1, into answer. */
void earliest_whistle(int n, const int* p, const char* s, const char* t, char* answer) {
    static int seen[2005], loop[2005], fail[2005];
    static char word[2005];
    int k[LIMBS] = {0}, step[LIMBS] = {1};
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        int size = 0;
        for (int i = start; !seen[i]; i = p[i]) {
            seen[i] = 1;
            loop[size++] = i;
        }
        for (int j = 0; j < size; j++) word[j] = s[loop[j]];
        fail[0] = 0;
        for (int j = 1, m = 0; j < size; j++) {
            while (m > 0 && word[j] != word[m]) m = fail[m - 1];
            if (word[j] == word[m]) m++;
            fail[j] = m;
        }
        int period = size - fail[size - 1];
        if (size % period != 0) period = size;
        int first = -1;
        for (int j = 0, m = 0; j < 2 * size - 1; j++) {
            char letter = t[loop[j % size]];
            while (m > 0 && letter != word[m]) m = fail[m - 1];
            if (letter == word[m]) m++;
            if (m == size) {
                first = j - size + 1;
                break;
            }
        }
        if (first < 0) {
            strcpy(answer, "-1");
            return;
        }
        first %= period;
        int have = big_mod(k, period), move = big_mod(step, period);
        int x = 0;
        while (x < period && (have + (long long)x * move) % period != first) x++;
        if (x == period) {
            strcpy(answer, "-1");
            return;
        }
        add_times(k, step, x);
        int a = move, b = period;
        while (a != 0) {
            int r = b % a;
            b = a;
            a = r;
        }
        int grown[LIMBS] = {0};
        add_times(grown, step, period / b);
        memcpy(step, grown, sizeof(step));
    }
    int top = LIMBS - 1;
    while (top > 0 && k[top] == 0) top--;
    int length = sprintf(answer, "%d", k[top]);
    for (int i = top - 1; i >= 0; i--) length += sprintf(answer + length, "%04d", k[i]);
}

int main(void) {
    static int p[2005];
    static char s[2005], t[2005], answer[1000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &p[i]);
        p[i]--;
    }
    scanf("%2000s %2000s", s, t);
    earliest_whistle(n, p, s, t, answer);
    puts(answer);
    return 0;
}
