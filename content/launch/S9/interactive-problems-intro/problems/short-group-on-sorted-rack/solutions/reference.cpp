#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, K, J, S, LIMIT = 0;

// The code of the carton in slot i (1 <= i <= N). Every call is counted.
int ask(int i) {
    if (++asked > LIMIT || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    int t = i - 1, part = N % K, block;
    if (t < (long long)J * K) block = t / K;
    else if (t < (long long)J * K + part) block = J;
    else block = J + 1 + (t - J * K - part) / K;
    return 3 * block + 1 + (int)((long long)block * S % 3);
}

// Return {code, first slot} of the code with fewer than k cartons.
pair<int, int> shortRun(int n, int k) {
    int lo = 0, hi = (n + k - 1) / k - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        int first = ask(mid * k + 1);  // viz: first
        int last = ask(mid * k + k);  // viz: last
        if (first != last) hi = mid;
        else lo = mid + 1;
    }
    return {ask(lo * k + 1), lo * k + 1};
}

int main() {
    cin >> N >> K >> J >> S;
    int groups = (N + K - 1) / K;
    while ((1LL << LIMIT) < groups) LIMIT++;
    LIMIT = 2 * LIMIT + 1;
    auto [code, slot] = shortRun(N, K);
    cout << code << ' ' << slot << '\n';
    return 0;
}
