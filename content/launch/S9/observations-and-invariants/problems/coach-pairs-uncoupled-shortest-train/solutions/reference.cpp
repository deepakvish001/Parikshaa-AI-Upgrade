#include <bits/stdc++.h>
using namespace std;

// Return the shortest train, or an empty string if nothing is left.
string shortestTrain(const string& s) {
    vector<int> parts(1, 0);
    for (char ch : s) {
        int last = parts.back();  // viz: coach
        if (ch == 'a') parts.back() ^= 1;
        else if (ch == 'c') parts.back() ^= 2;
        else if (last == 0 && parts.size() > 1) parts.pop_back();
        else parts.push_back(0);
    }
    const char* names[4] = {"", "a", "c", "ac"};
    string out;
    for (size_t i = 0; i < parts.size(); i++) {
        if (i) out += 'b';
        out += names[parts[i]];
    }
    return out;
}

int main() {
    string s;
    cin >> s;
    string answer = shortestTrain(s);
    cout << (answer.empty() ? "-" : answer) << '\n';
    return 0;
}
