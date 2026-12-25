#include <stdio.h>
#include <stdlib.h>
#include <string.h>

const char* winner(int n, const int* a) {
    int odd = 0;
    for (int i = 0; i < n; i++) odd += a[i] % 2;
    int even = n - odd;
    int left = odd % 2;
    if (even + odd / 2 > 0) left += 1;
    return (n - left) % 2 == 1 ? "Aman" : "Meher";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        int* a = (int*)malloc(n * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%s\n", winner(n, a));
        free(a);
    }
    return 0;
}
