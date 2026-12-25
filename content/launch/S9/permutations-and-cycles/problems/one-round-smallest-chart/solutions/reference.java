import java.io.*;
import java.util.*;

public class Main {
    static int size;
    static int[] lead, node;  // node: 0 nothing unused, -1 several rounds, else one round

    static int find(int v) {
        while (lead[v] != v) {
            lead[v] = lead[lead[v]];
            v = lead[v];
        }
        return v;
    }

    static void pull(int k) {
        int a = node[2 * k], b = node[2 * k + 1];
        if (a == 0) node[k] = b;
        else if (b == 0) node[k] = a;
        else if (a < 0 || b < 0 || find(a) != find(b)) node[k] = -1;
        else node[k] = a;
    }

    static int lowest(int k, int mine) {
        int label = node[k];
        if (label == 0 || (label > 0 && find(label) == mine)) return 0;
        if (k >= size) return k - size;
        int found = lowest(2 * k, mine);
        if (found == 0) found = lowest(2 * k + 1, mine);
        if (found == 0) node[k] = mine;
        return found;
    }

    // p[1..n] is the chart (index 0 unused). Return the new chart, also 1-indexed.
    static int[] oneRound(int n, int[] p) {
        lead = new int[n + 1];
        int[] open = new int[n + 1];
        int[] where = new int[n + 1];
        int rounds = 0;
        for (int start = 1; start <= n; start++) {
            if (lead[start] != 0) continue;
            rounds++;
            for (int at = start; lead[at] == 0; at = p[at]) {
                lead[at] = start;
                open[start]++;
            }
        }
        for (int i = 1; i <= n; i++) where[p[i]] = i;
        size = 1;
        while (size < n + 1) size *= 2;
        node = new int[2 * size];
        for (int v = 1; v <= n; v++) node[size + v] = lead[v];
        for (int k = size - 1; k >= 1; k--) pull(k);
        for (int i = 1; i <= n; i++) {
            int mine = find(i);
            if (rounds > 1) {
                int other = lowest(1, mine);
                if (other != 0 && (other < p[i] || open[mine] == 1)) {
                    int j = where[other];
                    p[j] = p[i];
                    where[p[i]] = j;
                    p[i] = other;
                    int gone = find(other);
                    lead[gone] = mine;
                    open[mine] += open[gone];
                    rounds--;
                }
            }
            open[mine]--;  // viz: fix
            int k = size + p[i];
            node[k] = 0;
            for (k /= 2; k > 0; k /= 2) pull(k);
        }
        return p;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        int[] chart = oneRound(n, p);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) out.append(chart[i]).append(' ');
        System.out.println(out.toString().trim());
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
