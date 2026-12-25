import java.io.*;
import java.util.*;

public class Main {
    static int[] par, dep, top;

    static int lowest(int u, int v) {
        while (top[u] != top[v]) {
            if (dep[top[u]] < dep[top[v]]) {
                int t = u;
                u = v;
                v = t;
            }
            u = par[top[u]];
        }
        return dep[u] < dep[v] ? u : v;
    }

    static int apart(int u, int v) {
        return dep[u] + dep[v] - 2 * dep[lowest(u, v)];
    }

    static int projection(int a, int b, int c) {
        int best = lowest(a, b), x = lowest(a, c), y = lowest(b, c);
        if (dep[x] > dep[best]) best = x;
        if (dep[y] > dep[best]) best = y;
        return best;
    }

    // track j joins u[j] and v[j]; each query is {a, b, c, d}.
    static int[] meetings(int n, int[] u, int[] v, int[][] queries) {
        int[] first = new int[n + 1], link = new int[2 * n], to = new int[2 * n];
        int size = 0;
        for (int j = 0; j < n - 1; j++) {
            to[++size] = v[j];
            link[size] = first[u[j]];
            first[u[j]] = size;
            to[++size] = u[j];
            link[size] = first[v[j]];
            first[v[j]] = size;
        }
        par = new int[n + 1];
        dep = new int[n + 1];
        top = new int[n + 1];
        int[] order = new int[n], weight = new int[n + 1], heavy = new int[n + 1];
        order[0] = 1;
        top[1] = 1;
        for (int i = 0, end = 1; i < end; i++) {
            int x = order[i];
            for (int k = first[x]; k > 0; k = link[k])
                if (to[k] != par[x]) {
                    par[to[k]] = x;
                    dep[to[k]] = dep[x] + 1;
                    order[end++] = to[k];
                }
        }
        for (int i = n - 1; i > 0; i--) {
            int x = order[i], p = par[x];
            weight[x]++;
            weight[p] += weight[x];
            if (heavy[p] == 0 || weight[x] > weight[heavy[p]]) heavy[p] = x;
        }
        for (int i = 1; i < n; i++) {
            int x = order[i];
            top[x] = heavy[par[x]] == x ? top[par[x]] : x;
        }
        int[] answers = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int a = queries[i][0], b = queries[i][1], c = queries[i][2], d = queries[i][3];
            int x = projection(a, b, c), y = projection(a, b, d);
            int answer = -1;
            if (apart(c, x) + apart(x, d) == apart(c, d)) {
                int p = apart(a, x), q = apart(c, x), r = apart(a, y);
                if (p <= r) {  // viz: way
                    if (p == q) answer = 2 * p;
                } else if (p - q >= 0 && p - q <= 2 * (p - r)) {
                    answer = p + q;
                }
            }
            answers[i] = answer;  // viz: save
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] u = new int[n - 1];
        int[] v = new int[n - 1];
        for (int j = 0; j < n - 1; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
        }
        int[][] queries = new int[q][];
        for (int i = 0; i < q; i++) queries[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt()};
        StringBuilder out = new StringBuilder();
        for (int value : meetings(n, u, v, queries)) out.append(value).append('\n');
        System.out.print(out);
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
