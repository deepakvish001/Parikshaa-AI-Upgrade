import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of v * v over all periods, modulo 1000000007.
    static long totalStrain(int n, int[] f) {
        long mod = 1000000007L;
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ f[i];  // viz: add
        long total = 0;
        for (int i = 0; i < 20; i++) {
            for (int j = 0; j < 20; j++) {
                long[] seen = new long[4];
                for (int p : prefix) seen[(p >> i & 1) * 2 + (p >> j & 1)]++;
                long pairs = i == j ? seen[0] * seen[3] : seen[0] * seen[3] + seen[1] * seen[2];
                total = (total + pairs % mod * ((1L << (i + j)) % mod)) % mod;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] f = new int[n];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        System.out.println(totalStrain(n, f));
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
