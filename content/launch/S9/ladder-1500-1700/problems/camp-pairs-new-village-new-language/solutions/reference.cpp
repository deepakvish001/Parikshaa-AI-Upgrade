#include <bits/stdc++.h>
using namespace std;

long long countPairs(int n, const vector<int>& village, const vector<int>& lang) {
    map<int, int> sameVillage, sameLang;
    map<pair<int, int>, int> sameBoth;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int& a = sameVillage[village[i]];
        int& b = sameLang[lang[i]];
        int& c = sameBoth[{village[i], lang[i]}];
        total += (long long)i - a - b + c;  // viz: add
        a++;
        b++;
        c++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> village(n), lang(n);
    for (int& x : village) cin >> x;
    for (int& x : lang) cin >> x;
    cout << countPairs(n, village, lang) << '\n';
    return 0;
}
