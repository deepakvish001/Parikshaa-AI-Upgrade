import java.io.*;
import java.util.*;

public class Main {
    static long winningMoves(int n, int[] a) {
        int total = 0;
        for (int x : a) {
            total ^= Integer.bitCount(x) % 3;  // viz: value
        }
        if (total == 0) return 0;
        long ways = 0;
        for (int x : a) {
            int p = Integer.bitCount(x);
            int want = (p % 3) ^ total;
            if (p >= 1 && (p - 1) % 3 == want)
                ways += p;  // viz: one
            else if (p >= 2 && (p - 2) % 3 == want)
                ways += p * (p - 1) / 2;  // viz: two
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(winningMoves(n, a));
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
