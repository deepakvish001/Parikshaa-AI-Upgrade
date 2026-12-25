#include <bits/stdc++.h>
using namespace std;

// p and c are 1-indexed. Return the nights modulo 1000000007.
long long sameLook(int n, const vector<int>& p, const vector<int>& c) {
    vector<int> small(n + 1, 0), best(n + 1, 1), word, fail;
    for (int d = 2; d <= n; d++)
        if (!small[d])
            for (int m = d; m <= n; m += d)
                if (!small[m]) small[m] = d;
    vector<char> seen(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        word.clear();
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            word.push_back(c[at]);  // viz: walk
        }
        int len = word.size(), k = 0;
        fail.assign(len, 0);
        for (int i = 1; i < len; i++) {
            while (k && word[i] != word[k]) k = fail[k - 1];
            if (word[i] == word[k]) k++;
            fail[i] = k;
        }
        int period = len - fail[len - 1];
        if (len % period) period = len;
        while (period > 1) {
            int q = small[period], power = 1;
            while (period % q == 0) period /= q, power *= q;
            if (power > best[q]) best[q] = power;
        }
    }
    long long answer = 1;
    for (int value : best) answer = answer * value % 1000000007;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1), c(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> c[i];
    cout << sameLook(n, p, c) << '\n';
    return 0;
}
