#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, P, A, B, S;
const int TOP = 2000000000;

// The load of shelf i. At most 29 calls.
int ask(int i) {
    if (++asked > 29 || i < 1 || i > N) {  // viz: ask
        printf("Too many questions\n");
        exit(0);
    }
    if (i == P) return TOP;
    if (i < P) return TOP - A * (P - i) - (int)((long long)i * S % A);
    return TOP - B * (i - P) - (int)((long long)i * S % B);
}

// Return {shelf, load} of the heaviest shelf.
pair<int, int> heaviestShelf(int n) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    cin >> N >> P >> A >> B >> S;
    // call heaviestShelf(N) and print
    return 0;
}
