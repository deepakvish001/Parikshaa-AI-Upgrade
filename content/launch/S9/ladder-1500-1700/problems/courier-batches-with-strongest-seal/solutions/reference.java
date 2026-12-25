import java.io.*;
import java.util.*;

public class Main {
    // Return the largest AND of the k batch XORs.
    static int bestSeal(int n, int k, int[] a) {
        int[] prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
        int best = 0;
        for (int bit = 29; bit >= 0; bit--) {
            int want = best | (1 << bit);
            if ((prefix[n] & want) != (k % 2 == 1 ? want : 0)) continue;
            int need = want, cuts = 0;
            for (int i = 1; i < n; i++)
                if (cuts < k - 1 && (prefix[i] & want) == need) {
                    cuts++;
                    need ^= want;
                }
            if (cuts == k - 1) best = want;  // viz: check
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bestSeal(n, k, a));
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
