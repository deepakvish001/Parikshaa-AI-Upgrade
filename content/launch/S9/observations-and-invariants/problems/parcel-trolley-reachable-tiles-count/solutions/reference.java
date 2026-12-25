import java.io.*;
import java.util.*;

public class Main {
    // steps a and b, the shed is 0..W by 0..H. Return the number of reachable tiles in it.
    static long countTiles(long a, long b, long W, long H) {
        long g = a, rest = b;
        while (rest != 0) {
            long t = g % rest;  // viz: gcd
            g = rest;
            rest = t;
        }
        long columns = W / g + 1;
        long rows = H / g + 1;
        if ((a / g + b / g) % 2 == 1) return columns * rows;  // viz: all
        return (columns * rows + 1) / 2;  // viz: half
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            long W = in.nextLong();
            long H = in.nextLong();
            out.append(countTiles(a, b, W, H)).append('\n');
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
