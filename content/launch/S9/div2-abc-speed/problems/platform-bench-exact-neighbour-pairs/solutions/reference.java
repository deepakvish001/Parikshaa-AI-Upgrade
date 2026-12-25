import java.io.*;
import java.util.*;

public class Main {
    // Return a string of n characters '0'/'1' with k ones and p neighbour pairs, or "-1".
    static String seatPlan(int n, int k, int p) {
        if (k == 0) return p == 0 ? "0".repeat(n) : "-1";
        if (p > k - 1 || k + (k - p - 1) > n) return "-1";
        String block = "1".repeat(p + 1);  // viz: block
        String singles = "01".repeat(k - p - 1);  // viz: singles
        String seats = block + singles;  // viz: join
        return seats + "0".repeat(n - seats.length());  // viz: pad
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int p = in.nextInt();
        System.out.println(seatPlan(n, k, p));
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
