import java.io.*;
import java.util.*;

public class Main {
    // Return the number of blocks on which the first player wins.
    static long countWins(int[] a) {
        int[] par = new int[2];
        long[][] seen = {{1, 0}, {1, 0}};
        long wins = 0;
        for (int r = 1; r <= a.length; r++) {
            par[r % 2] ^= a[r - 1] % 2;
            int other = 1 - r % 2;
            long match = seen[other][par[other] ^ 1];
            wins += match;  // viz: post
            seen[0][par[0]]++;
            seen[1][par[1]]++;
        }
        return wins;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countWins(a));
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
