#include <bits/stdc++.h>
using namespace std;

long long countPairs(const vector<int>& school, const vector<int>& village) {
    vector<int> bySchool(1001, 0), byVillage(1001, 0), byBoth(1001 * 1001, 0);
    long long total = 0;
    for (int i = 0; i < (int)school.size(); i++) {
        int s = school[i], v = village[i];
        int key = s * 1001 + v;
        total += i - bySchool[s] - byVillage[v] + byBoth[key];  // viz: add
        bySchool[s]++;
        byVillage[v]++;
        byBoth[key]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> school(n), village(n);
    for (int i = 0; i < n; i++) cin >> school[i] >> village[i];
    cout << countPairs(school, village) << '\n';
    return 0;
}
