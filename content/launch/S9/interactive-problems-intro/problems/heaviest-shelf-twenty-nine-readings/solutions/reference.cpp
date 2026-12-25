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
    if (n == 1) return {1, ask(1)};
    auto read = [&](int x) { return x <= n ? ask(x) : -x; };
    vector<int> fib = {0, 1};
    while (fib.back() < n + 1) fib.push_back(fib.back() + fib[fib.size() - 2]);
    int k = fib.size() - 1, lo = 0;
    int x = fib[k - 2], y = fib[k - 1];
    int atX = read(x), atY = read(y);
    while (k > 4) {
        k--;
        if (atX < atY) {
            lo = x;
            x = y;
            atX = atY;
            y = lo + fib[k - 1];
            atY = read(y);
        } else {
            y = x;
            atY = atX;
            x = lo + fib[k - 2];
            atX = read(x);
        }
    }
    if (atX > atY) return {x, atX};
    return {y, atY};
}

int main() {
    cin >> N >> P >> A >> B >> S;
    auto [shelf, load] = heaviestShelf(N);
    cout << shelf << ' ' << load << '\n';
    return 0;
}
