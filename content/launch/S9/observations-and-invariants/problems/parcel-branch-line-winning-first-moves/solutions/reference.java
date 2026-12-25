import java.io.*;
import java.util.*;

public class Main {
    // p[v] is the next station of v (v = 2..n), a[v] its parcels; index 0 is unused. Return the count.
    static int winningMoves(int n, int[] p, int[] a) {
        int[] odd = new int[n + 1];
        int mix = 0;
        for (int v = 2; v <= n; v++) {
            odd[v] = 1 - odd[p[v]];  // viz: depth
            if (odd[v] == 1) mix ^= a[v];
        }
        int moves = 0;
        for (int v = 2; v <= n; v++) {
            long send;
            if (odd[v] == 1) send = (long) a[v] - (a[v] ^ mix);
            else send = (long) (a[p[v]] ^ mix) - a[p[v]];
            if (send >= 1 && send <= a[v]) moves++;  // viz: count
        }
        return moves;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1], a = new int[n + 1];
        for (int v = 2; v <= n; v++) p[v] = in.nextInt();
        for (int v = 1; v <= n; v++) a[v] = in.nextInt();
        System.out.println(winningMoves(n, p, a));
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
