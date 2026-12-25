import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] parent, int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    }

    // Parcel j goes to courier a[j] or b[j] (0-based arrays). Return the most bonuses.
    static int happyCouriers(int n, int m, int[] a, int[] b) {
        int[] parent = new int[n + 1];
        for (int v = 0; v <= n; v++) parent[v] = v;
        for (int j = 0; j < m; j++) {
            int x = findRoot(parent, a[j]), y = findRoot(parent, b[j]);
            parent[x] = y;  // viz: join
        }
        int[] odd = new int[n + 1];
        for (int j = 0; j < m; j++) {
            int root = findRoot(parent, a[j]);
            odd[root] ^= 1;  // viz: count
        }
        int happy = n;
        for (int v = 1; v <= n; v++) happy -= odd[v];
        return happy;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        System.out.println(happyCouriers(n, m, a, b));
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
