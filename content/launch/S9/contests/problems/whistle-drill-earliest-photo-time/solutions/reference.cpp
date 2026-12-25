#include <bits/stdc++.h>
using namespace std;

typedef vector<int> Big;
static const int BASE = 10000;

static int bigMod(const Big& a, int m) {
    long long r = 0;
    for (int i = (int)a.size() - 1; i >= 0; i--) r = (r * BASE + a[i]) % m;
    return (int)r;
}

static void addTimes(Big& a, const Big& b, int f) {
    long long carry = 0;
    for (size_t i = 0; i < b.size() || carry > 0; i++) {
        if (i == a.size()) a.push_back(0);
        long long v = a[i] + carry + (i < b.size() ? (long long)b[i] * f : 0);
        a[i] = v % BASE;
        carry = v / BASE;
    }
}
// p[i] (0-based) is where the athlete on spot i runs. Return the number of whistles as text, or "-1".
string earliestWhistle(int n, const vector<int>& p, const string& s, const string& t) {
    vector<bool> seen(n, false);
    Big k(1, 0), step(1, 1);
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        vector<int> loop;
        for (int i = start; !seen[i]; i = p[i]) {
            seen[i] = true;  // viz: walk
            loop.push_back(i);
        }
        int size = loop.size();
        string word;
        for (int j : loop) word += s[j];
        vector<int> fail(size, 0);
        for (int j = 1, m = 0; j < size; j++) {
            while (m > 0 && word[j] != word[m]) m = fail[m - 1];
            if (word[j] == word[m]) m++;
            fail[j] = m;
        }
        int period = size - fail[size - 1];
        if (size % period != 0) period = size;
        int first = -1;
        for (int j = 0, m = 0; j < 2 * size - 1; j++) {
            char letter = t[loop[j % size]];
            while (m > 0 && letter != word[m]) m = fail[m - 1];
            if (letter == word[m]) m++;
            if (m == size) {
                first = j - size + 1;
                break;
            }
        }
        if (first < 0) return "-1";
        first %= period;
        int have = bigMod(k, period), move = bigMod(step, period);
        int x = 0;
        while (x < period && (have + (long long)x * move) % period != first) x++;
        if (x == period) return "-1";
        addTimes(k, step, x);
        int a = move, b = period;
        while (a != 0) {
            int r = b % a;
            b = a;
            a = r;
        }
        Big grown(1, 0);
        addTimes(grown, step, period / b);  // viz: merge
        step = grown;
    }
    while (k.size() > 1 && k.back() == 0) k.pop_back();
    string text = to_string(k.back());
    for (int i = (int)k.size() - 2; i >= 0; i--) {
        string part = to_string(k[i]);
        text += string(4 - part.size(), '0') + part;
    }
    return text;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& x : p) {
        cin >> x;
        x--;
    }
    string s, t;
    cin >> s >> t;
    cout << earliestWhistle(n, p, s, t) << '\n';
    return 0;
}
