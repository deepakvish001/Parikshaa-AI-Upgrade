import java.io.*;
import java.util.*;

public class Main {
    static int sameSeats(int r, int c) {
        int a = r - 1, b = c - 1;
        while (b != 0) {
            int rest = a % b;  // viz: step
            a = b;
            b = rest;
        }
        if (r == 1 || c == 1) return r * c;
        return a + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt();
            int c = in.nextInt();
            out.append(sameSeats(r, c)).append('\n');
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
