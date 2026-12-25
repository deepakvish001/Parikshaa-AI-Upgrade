import java.io.*;
import java.util.*;

public class Main {

    // Platform i is crossed with probability a[i]/b[i]. Return the expected minutes of each question, mod 1000000007.
    static long[] walkTimes(int n, int[] a, int[] b, int[] left, int[] right) {
        // TODO: your code here
        return new long[left.length];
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
