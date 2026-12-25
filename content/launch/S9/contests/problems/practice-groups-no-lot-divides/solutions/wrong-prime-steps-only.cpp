#include <bits/stdc++.h>
using namespace std;

int fewestGroups(int n, const vector<int>& lot) {
    int top = *max_element(lot.begin(), lot.end());
    vector<int> cnt(top + 1, 0), below(top + 1, 0);
    for (int x : lot) cnt[x]++;
    int answer = 0;
    for (int v = 1; v <= top; v++) {
        if (cnt[v] == 0) continue;
        int chain = below[v] + cnt[v];
        answer = std::max(answer, chain);  // viz: value
        for (int p : {2, 3, 5, 7, 11, 13}) if (1LL * v * p <= top) below[v * p] = std::max(below[v * p], chain);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lot(n);
    for (int& x : lot) cin >> x;
    cout << fewestGroups(n, lot) << '\n';
    return 0;
}
