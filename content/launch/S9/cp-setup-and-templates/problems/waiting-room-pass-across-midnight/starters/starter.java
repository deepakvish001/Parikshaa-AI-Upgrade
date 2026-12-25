import java.io.*;
import java.util.*;

public class Main {
    // each case is {b, c, d}: b and c in minutes after midnight. Return one answer per case.
    static int[] passLeft(int[][] cases) {
        // TODO: your code here
        return new int[0];
    }

    static int minutes(String s) {
        return Integer.parseInt(s.substring(0, 2)) * 60 + Integer.parseInt(s.substring(3));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the cases, solve, print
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
