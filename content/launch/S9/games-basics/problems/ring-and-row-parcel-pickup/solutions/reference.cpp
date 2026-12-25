#include <bits/stdc++.h>
using namespace std;

// shape is "row" or "ring". Return "First" or "Second".
string pickWinner(long long n, long long k, const string& shape) {
    bool first;
    if (k == 1) first = n % 2 == 1;
    else if (shape == "row") first = true;
    else first = n <= k;
    return first ? "First" : "Second";  // viz: rack
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        string shape;
        cin >> n >> k >> shape;
        cout << pickWinner(n, k, shape) << '\n';
    }
    return 0;
}
