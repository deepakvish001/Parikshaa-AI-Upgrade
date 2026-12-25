#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the shortest train into out (it has room for strlen(s) + 1 characters). */
void shortest_train(const char* s, char* out) {
    int n = (int)strlen(s);
    int* parts = (int*)calloc(n + 2, sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'a') parts[top] ^= 1;
        else if (s[i] == 'c') parts[top] ^= 2;
        else if (parts[top] == 0 && top > 0) top--;
        else parts[++top] = 0;
    }
    int len = 0;
    for (int i = 0; i <= top; i++) {
        if (i) out[len++] = 'b';
        if (parts[i] & 1) out[len++] = 'a';
        if (parts[i] & 2) out[len++] = 'c';
    }
    out[len] = '\0';
    free(parts);
}

int main(void) {
    static char s[200005], out[200005];
    if (scanf("%200004s", s) != 1) return 0;
    shortest_train(s, out);
    printf("%s\n", out[0] ? out : "-");
    return 0;
}
