import java.io.*;
import java.util.*;

public class Main {
    static int[] spf;
    static int[] power;
    static long divisors = 1;

    static void change(int x, int sign) {
        while (x > 1) {
            int p = spf[x] != 0 ? spf[x] : x, e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            int old = power[p];
            divisors = divisors / (old + 1) * (old + sign * e + 1);
            power[p] = old + sign * e;
        }
    }

    // Return the number of stretches whose product has at least k divisors.
    static long countGrand(int n, long k, int[] a) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
