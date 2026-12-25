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
    // TODO: your code here
    return {0, 0};
}

int main() {
    cin >> N >> K >> J >> S;
    int groups = (N + K - 1) / K;
    while ((1LL << LIMIT) < groups) LIMIT++;
    LIMIT = 2 * LIMIT + 1;
    // call shortRun(N, K) and print
    return 0;
}
