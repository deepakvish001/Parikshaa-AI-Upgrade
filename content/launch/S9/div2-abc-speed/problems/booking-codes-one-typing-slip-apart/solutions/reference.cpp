#include <bits/stdc++.h>
using namespace std;

// Every code has k characters. Return the number of pairs one slip apart.
long long slipPairs(int n, int k, const vector<string>& codes) {
    unordered_map<string, int> same, hidden;
    same.reserve(2 * n);
    hidden.reserve(2 * n * k);
    long long total = 0;
    for (const string& code : codes) {
        int equal = 0;
        auto it = same.find(code);
        if (it != same.end()) equal = it->second;
        for (int p = 0; p < k; p++) {
            string key = code;
            key[p] = '*';
            int& seen = hidden[key];
            total += seen - equal;  // viz: hide
            seen++;
        }
        for (int p = 0; p + 1 < k; p++) {
            if (code[p] == code[p + 1]) continue;
            string other = code;
            swap(other[p], other[p + 1]);
            auto found = same.find(other);
            if (found != same.end()) total += found->second;
        }
        same[code]++;
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<string> codes(n);
    for (string& s : codes) cin >> s;
    cout << slipPairs(n, k, codes) << "\n";
}
