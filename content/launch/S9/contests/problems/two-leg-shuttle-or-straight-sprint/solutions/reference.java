import java.io.*;
import java.util.*;

public class Main {
    // Return "TWO", "ONE" or "SAME".
    static String longerPath(long a, long b, long c) {
        long k = c - a - b;
        if (k < 0) return "TWO";
        int cmp = Long.compareUnsigned(4 * a * b, k * k);
        if (cmp > 0) return "TWO";
        if (cmp < 0) return "ONE";
        return "SAME";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            String word = longerPath(a, b, c);
            out.append(word).append('\n');  // viz: day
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
