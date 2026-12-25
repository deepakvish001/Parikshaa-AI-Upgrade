#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* times[i] is "HH:MM". Returns the days and writes the minutes. */
long long log_span(int n, char times[][6], long long* minutes) {
    long long days = 1, passed = 0;
    int hour, minute;
    sscanf(times[0], "%d:%d", &hour, &minute);
    int before = hour * 60 + minute;
    for (int i = 1; i < n; i++) {
        sscanf(times[i], "%d:%d", &hour, &minute);
        int now = hour * 60 + minute;
        if (now <= before) {
            days++;
            passed += 1440;
        }
        passed += now - before;
        before = now;
    }
    *minutes = passed;
    return days;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*times)[6] = malloc((size_t)n * sizeof *times);
    for (int i = 0; i < n; i++) scanf("%5s", times[i]);
    long long minutes;
    long long days = log_span(n, times, &minutes);
    printf("%lld %lld\n", days, minutes);
    free(times);
    return 0;
}
