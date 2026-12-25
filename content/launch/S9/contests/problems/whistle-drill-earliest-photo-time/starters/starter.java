import java.io.*;
import java.math.BigInteger;
import java.util.*;

public class Main {
    // p[i] (0-based) is where the athlete on spot i runs. Return the number of whistles as text, or "-1".
    static String earliestWhistle(int n, int[] p, String s, String t) {
        // TODO: your code here
        return "0";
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
