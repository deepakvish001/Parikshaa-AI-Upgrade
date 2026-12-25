import java.io.*;
import java.util.*;

public class Main {
    // Return the single digit (1..9).
    static int stripDigit(long L, long R) {
        long ends = (L % 9 + R % 9) % 9;
        long many = (R - L + 1) % 9;
        int rest = (int) (ends * many * 5 % 9);
        return rest != 0 ? rest : 9;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long L = in.nextLong();
            long R = in.nextLong();
            out.append(stripDigit(L, R)).append('\n');  // viz: strip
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
