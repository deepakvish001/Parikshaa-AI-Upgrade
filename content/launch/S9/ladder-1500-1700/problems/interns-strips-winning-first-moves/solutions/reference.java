import java.io.*;
import java.util.*;

public class Main {
    static int winningMoves(int[] a, int k) {
        int total = 0;
        for (int x : a) total ^= x % (k + 1);
        if (total == 0) return 0;
        int ways = 0;
        for (int x : a) {
            int now = x % (k + 1);
            int want = now ^ total;
            if (want < now || (want <= k && x > k))
                ways++;  // viz: good
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(winningMoves(a, k));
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
