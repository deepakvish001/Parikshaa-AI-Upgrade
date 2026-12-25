#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ops holds type r pairs. Writes the answers of types 4 and 5 into answers and returns how many. */
int cloak_room(int m, int q, const int* ops, long long* answers) {
    int* own = (int*)calloc(m + 1, sizeof(int));
    int* stamp = (int*)calloc(m + 1, sizeof(int));
    int checks = 0, count = 0;
    long long groups = 0, singles = 0;
    for (int i = 0; i < q; i++) {
        int kind = ops[2 * i], r = ops[2 * i + 1];
        if (kind == 1) {
            if (stamp[r] != checks) {
                stamp[r] = checks;
                own[r] = 0;
            }
            own[r]++;
            singles++;
        } else if (kind == 2) {
            groups++;
        } else if (kind == 3) {
            checks++;
            groups = 0;
            singles = 0;
        } else if (kind == 4) {
            long long mine = stamp[r] == checks ? own[r] : 0;
            answers[count++] = mine + groups;
        } else {
            answers[count++] = singles + groups * m;
        }
    }
    free(own);
    free(stamp);
    return count;
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    int* ops = (int*)calloc(2 * q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[2 * i]);
        if (ops[2 * i] == 1 || ops[2 * i] == 4) scanf("%d", &ops[2 * i + 1]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = cloak_room(m, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    free(ops);
    free(answers);
    return 0;
}
