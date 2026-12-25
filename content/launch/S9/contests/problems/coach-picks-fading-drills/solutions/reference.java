import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total for exactly k drills.
    static long bestTraining(int[] v, int[] d, int k) {
        int n = v.length;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = d[i] * 10000000L + v[i];
        Arrays.sort(a);
        long[] best = new long[k + 1];
        Arrays.fill(best, -1000000000000000000L);
        best[0] = 0;
        int taken = 0;
        for (int i = n - 1; i >= 0; i--) {
            long drop = a[i] / 10000000L, value = a[i] % 10000000L;
            taken = Math.min(k, taken + 1);  // viz: drill
            for (int j = taken; j > 0; j--) {
                long score = best[j - 1] + value - drop * (j - 1);
                if (score > best[j]) best[j] = score;
            }
        }
        return best[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] v = new int[n], d = new int[n];
        for (int i = 0; i < n; i++) {
            v[i] = in.nextInt();
            d[i] = in.nextInt();
        }
        System.out.println(bestTraining(v, d, k));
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
