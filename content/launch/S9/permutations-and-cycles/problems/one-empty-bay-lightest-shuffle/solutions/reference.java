import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n.
    static long leastEffort(int n, int[] p, int[] w) {
        boolean[] used = new boolean[n + 1];
        boolean[] done = new boolean[n + 1];
        for (int i = 1; i <= n; i++) used[p[i]] = true;
        int goal = 1;
        while (used[goal]) goal++;
        long total = 0;
        int at = goal;
        done[at] = true;
        while (p[at] != 0) {
            total += w[at];
            at = p[at];
            done[at] = true;
        }
        for (int start = 1; start <= n; start++) {
            if (done[start] || p[start] == start) continue;
            int light = 1000000000;
            for (at = start; !done[at]; at = p[at]) {
                done[at] = true;
                total += w[at];  // viz: carry
                light = Math.min(light, w[at]);
            }
            total += light;  // viz: extra
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        int[] w = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) w[i] = in.nextInt();
        System.out.println(leastEffort(n, p, w));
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
