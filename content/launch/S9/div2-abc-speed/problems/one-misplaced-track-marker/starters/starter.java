import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) { int t = a % b; a = b; b = t; }
        return a;
    }

    // Return the largest G that fits at least n - 1 posts.
    static int largestGap(int[] x) {
        // TODO: your code here
        return 1;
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
