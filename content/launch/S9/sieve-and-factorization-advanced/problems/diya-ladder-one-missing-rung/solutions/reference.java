import java.io.*;
import java.util.*;

public class Main {
    // Return the largest number of diyas in a ladder.
    static int longestLadder(int n, int[] a) {
        int top = 0;
        for (int v : a) top = Math.max(top, v);
        int[] spf = new int[top + 1];
        for (int p = 2; (long) p * p <= top; p++) {
            if (spf[p] != 0) continue;
            for (int m = p * p; m <= top; m += p) if (spf[m] == 0) spf[m] = p;
        }
        boolean[] here = new boolean[top + 1];
        for (int x : a) here[x] = true;
        int[] plain = new int[top + 1];
        int[] skip = new int[top + 1];
        int[] primes = new int[10];
        int best = 0;
        for (int x = 1; x <= top; x++) {
            if (!here[x]) continue;
            int k = 0;
            for (int rest = x; rest > 1;) {
                int p = spf[rest] != 0 ? spf[rest] : rest;
                primes[k++] = p;
                while (rest % p == 0) rest /= p;
            }
            int one = 1, two = 1;
            for (int i = 0; i < k; i++) {
                int y = x / primes[i];
                if (plain[y] >= one) one = plain[y] + 1;
                if (skip[y] >= two) two = skip[y] + 1;
                for (int j = i; j < k; j++) {
                    int q = primes[j];
                    if (y % q == 0 && plain[y / q] >= two) two = plain[y / q] + 1;
                }
            }
            plain[x] = one;
            skip[x] = Math.max(one, two);  // viz: place
            best = Math.max(best, skip[x]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(longestLadder(n, a));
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
