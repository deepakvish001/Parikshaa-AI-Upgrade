import java.io.*;
import java.util.*;

public class Main {
    static String winner(int[] a) {
        int odd = 0;
        for (int x : a) odd += x % 2;
        int even = a.length - odd;
        int left = odd % 2;  // viz: odd
        if (even + odd / 2 > 0) {
            left += 1;  // viz: even
        }
        int moves = a.length - left;
        return moves % 2 == 1 ? "Aman" : "Meher";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            out.append(winner(a)).append('\n');
        }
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
