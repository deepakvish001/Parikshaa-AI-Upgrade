import java.io.*;
import java.util.*;

public class Main {
    // d[i] belongs to station i + 1; track j joins u[j] and v[j]. Return the fewest new booths.
    static int fewestBooths(int n, int[] d, int[] built, int[] u, int[] v) {
        final int far = 1000000000;
        int[] head = new int[n + 1], link = new int[2 * n], to = new int[2 * n];
        int size = 0;
        for (int j = 0; j < n - 1; j++) {
            to[++size] = v[j];
            link[size] = head[u[j]];
            head[u[j]] = size;
            to[++size] = u[j];
            link[size] = head[v[j]];
            head[v[j]] = size;
        }
        int[] parent = new int[n + 1], order = new int[n];
        order[0] = 1;
        for (int i = 0, end = 1; i < end; i++) {
            int x = order[i];
            for (int k = head[x]; k > 0; k = link[k])
                if (to[k] != parent[x]) {
                    parent[to[k]] = x;
                    order[end++] = to[k];
                }
        }
        int[] need = new int[n + 1], have = new int[n + 1];
        Arrays.fill(have, far);
        for (int i = 1; i <= n; i++) need[i] = d[i - 1];
        for (int b : built) have[b] = 0;
        int booths = 0;
        for (int i = n - 1; i >= 0; i--) {
            int x = order[i];
            if (have[x] <= need[x]) {
                need[x] = far;
            } else if (need[x] == 0) {  // viz: build
                booths++;
                have[x] = 0;
                need[x] = far;
            }
            int p = parent[x];
            if (p > 0) {
                need[p] = Math.min(need[p], need[x] - 1);  // viz: up
                have[p] = Math.min(have[p], have[x] + 1);
            }
        }
        if (need[1] <= n) booths++;
        return booths;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int e = in.nextInt();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        int[] built = new int[e];
        for (int i = 0; i < e; i++) built[i] = in.nextInt();
        int[] u = new int[n - 1];
        int[] v = new int[n - 1];
        for (int j = 0; j < n - 1; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
        }
        System.out.println(fewestBooths(n, d, built, u, v));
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
