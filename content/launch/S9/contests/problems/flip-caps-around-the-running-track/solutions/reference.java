import java.io.*;
import java.util.*;

public class Main {
    // a: the card numbers around the ring. Return the largest total.
    static long bestScore(int n, int k, int[] a) {
        int g = n, b = k;
        while (b != 0) { int t = g % b; g = b; b = t; }
        long total = 0;
        long[] lost = {0, 0};
        for (int x : a) total += Math.abs(x);
        for (int r = 0; r < g; r++) {
            int odd = 0, smallest = Integer.MAX_VALUE;
            for (int i = r; i < n; i += g) {
                if (a[i] < 0) odd ^= 1;
                smallest = Math.min(smallest, Math.abs(a[i]));
            }
            lost[1 - odd] += 2L * smallest;  // viz: group
        }
        if ((k / g) % 2 == 0) return total - lost[0];
        return total - Math.min(lost[0], lost[1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestScore(n, k, a));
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
