import java.io.*;
import java.util.*;

public class Main {
    // smallest t with t % len1 == d1 and t % len2 == d2, or -1

    // p is 1-indexed; asks[j] is {a, x, b, y}. Return the nights.
    static long[] meetingNights(int n, int[] p, int[][] asks) {
        // TODO: your code here
        return new long[asks.length];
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
