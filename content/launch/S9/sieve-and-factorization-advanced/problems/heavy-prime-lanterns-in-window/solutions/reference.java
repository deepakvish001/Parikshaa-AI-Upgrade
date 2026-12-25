import java.io.*;
import java.util.*;

public class Main {
    // Return the number of heavy x with L <= x <= R.
    static int heavyCount(long L, long R) {
        int limit = 1;
        while ((long) (limit + 1) * (limit + 1) <= R) limit++;
        int size = (int) (R - L + 1);
        long[] rest = new long[size];
        long[] largest = new long[size];
        for (int i = 0; i < size; i++) rest[i] = L + i;
        boolean[] composite = new boolean[limit + 1];
        for (int p = 2; p <= limit; p++) {
            if (composite[p]) continue;
            for (long m = (long) p * p; m <= limit; m += p) composite[(int) m] = true;
            for (long i = (p - L % p) % p; i < size; i += p) {
                largest[(int) i] = p;  // viz: mark
                while (rest[(int) i] % p == 0) rest[(int) i] /= p;
            }
        }
        int total = 0;
        for (int i = 0; i < size; i++) {
            long x = L + i;
            long top = rest[i] > 1 ? rest[i] : largest[i];
            if (top > 0 && top > x / top) {  // viz: judge
                total++;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long L = in.nextLong();
        long R = in.nextLong();
        System.out.println(heavyCount(L, R));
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
