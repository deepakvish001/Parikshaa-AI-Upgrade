import java.io.*;
import java.util.*;

public class Main {
    // union-find over the rounds and a segment tree over the unused numbers

    // p[1..n] is the chart (index 0 unused). Return the new chart, also 1-indexed.
    static int[] oneRound(int n, int[] p) {
        // TODO: your code here
        return p;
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
